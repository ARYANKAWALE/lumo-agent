"""Standalone web server — run Lumo as a mobile-accessible service.

Usage:
    lumo-web              # default port 8765
    lumo-web 9000         # custom port
    lumo-web --port 9000  # explicit
"""
from __future__ import annotations

import os
import sys
import time


def _extract_text(content) -> str:
    """Extract plain text from response content blocks."""
    if isinstance(content, str):
        return content.strip()
    texts = []
    for b in content if isinstance(content, list) else []:
        if hasattr(b, "type"):
            if b.type == "text":
                t = (b.text or "").strip()
                if t:
                    texts.append(t)
        elif isinstance(b, dict) and b.get("type") == "text":
            t = (b.get("text", "") or "").strip()
            if t:
                texts.append(t)
    return "\n".join(texts)


def main() -> None:
    port = 8765
    if len(sys.argv) > 1:
        arg = sys.argv[1]
        if arg == "--port" and len(sys.argv) > 2:
            port = int(sys.argv[2])
        elif arg.isdigit():
            port = int(arg)

    from . import state
    from .bootstrap import ensure_lumo_agent_defaults
    from .auth.client import make_client
    from .storage.sessions import db_init, db_create_session
    from .web.server import start_web_server, primary_remote_url
    from .web.bridge import WebBridge
    from .web.state_api import snapshot_from_state

    # Initialize runtime
    ensure_lumo_agent_defaults()
    state.client = make_client()
    db_init()
    state.current_session_id = db_create_session(state.MODEL)
    state.web_port = port
    state.web_enabled = True

    from .repl.stream import call_claude_stream
    from .repl.render import render_assistant
    from .repl.system import build_system
    from .tools.router import select_tools
    from .main import prepare_user_prompt
    from .commands.dispatch import handle_slash

    bridge = WebBridge()

    def on_submit(text: str) -> None:
        from . import state as _state
        prepared = prepare_user_prompt(text, include_clipboard=False)
        if prepared is None:
            return
        msg = {"role": "user", "content": prepared}
        _state.messages.append(msg)
        if _state.current_session_id:
            from .storage.sessions import db_append_message, db_set_title_if_empty
            db_append_message(
                _state.current_session_id,
                len(_state.messages) - 1,
                msg,
            )
            db_set_title_if_empty(
                _state.current_session_id,
                text if isinstance(text, str) else text,
            )

        # Emit user message to SSE subscribers (web UI + Telegram bot)
        bridge.emit("message", {"role": "you", "text": text, "title": "you"})

        try:
            while True:
                if _state.cancel_requested.is_set():
                    _state.cancel_requested.clear()
                    break
                resp = call_claude_stream()
                asst_msg = {"role": "assistant", "content": resp.content}
                _state.messages.append(asst_msg)
                if _state.current_session_id:
                    from .storage.sessions import db_append_message
                    db_append_message(
                        _state.current_session_id,
                        len(_state.messages) - 1,
                        asst_msg,
                    )
                if bridge.silent:
                    from .console import console as _con
                    _con.quiet = True
                    more = render_assistant(resp)
                    _con.quiet = False
                else:
                    more = render_assistant(resp)

                # Emit assistant response text to SSE subscribers
                asst_text = _extract_text(resp.content)
                if asst_text:
                    bridge.emit(
                        "message",
                        {"role": "assistant", "text": asst_text, "title": "lumo"},
                    )

                if resp.stop_reason == "end_turn" or not more:
                    break
                if (
                    _state.current_session_id
                    and _state.messages
                    and _state.messages[-1] is not asst_msg
                ):
                    from .storage.sessions import db_append_message
                    db_append_message(
                        _state.current_session_id,
                        len(_state.messages) - 1,
                        _state.messages[-1],
                    )
        except KeyboardInterrupt:
            pass
        except Exception as e:
            from .console import console
            console.print(f"[red]error: {e}[/]")

    def on_cancel() -> None:
        from . import state as _state
        _state.cancel_requested.set()

    bridge.set_handlers(on_submit=on_submit, on_cancel=on_cancel)

    # Start server with a fake app object for snapshot functionality
    class WebAppStub:
        _busy = False

    server, urls, bound_port = start_web_server(
        bridge=bridge,
        app=WebAppStub(),  # type: ignore
        port=port,
    )

    lan_url = primary_remote_url(urls)
    print(f"\n  🌐 Lumo Remote Control")
    print(f"  {'=' * 40}")
    print(f"  URL:   {lan_url}")
    print(f"  Port:  {bound_port}")
    print(f"  Token: {bridge.token}")
    print(f"\n  Open the URL on your mobile browser to control Lumo.")
    print(f"  Press Ctrl+C to stop.\n")

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\n  Shutting down...")


if __name__ == "__main__":
    main()
