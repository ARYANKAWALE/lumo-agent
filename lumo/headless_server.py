"""Minimal headless web server for Lumo — no TUI, runs 24/7."""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ['LUMO_HTTP_READ_TIMEOUT'] = '300'

from lumo import state
from lumo.bootstrap import ensure_lumo_agent_defaults
from lumo.auth.client import make_client
from lumo.storage.sessions import db_init, db_create_session
from lumo.web.server import start_web_server, primary_remote_url
from lumo.web.bridge import WebBridge

ensure_lumo_agent_defaults()
state.client = make_client()
db_init()
state.current_session_id = db_create_session(state.MODEL)
state.web_port = 8765
state.web_enabled = True

bridge = WebBridge()

def on_submit(text):
    text = (text or "").strip()
    if not text:
        return
    from lumo.repl.stream import call_claude_stream
    from lumo.repl.render import render_assistant
    from lumo.main import prepare_user_prompt, _send_and_loop
    prepared = prepare_user_prompt(text, include_clipboard=False)
    if prepared is None:
        return
    msg = {"role": "user", "content": prepared}
    state.messages.append(msg)
    bridge.emit("message", {"role": "you", "text": text, "title": "you"})
    try:
        while True:
            if state.cancel_requested.is_set():
                state.cancel_requested.clear()
                break
            resp = call_claude_stream()
            asst_msg = {"role": "assistant", "content": resp.content}
            state.messages.append(asst_msg)
            render_assistant(resp)
            if resp.stop_reason == "end_turn":
                break
    except Exception as e:
        print(f"[Lumo] Error: {e}")

def on_cancel():
    state.cancel_requested.set()

bridge.set_handlers(on_submit=on_submit, on_cancel=on_cancel)

server, urls, bound_port = start_web_server(
    bridge=bridge,
    app=type("obj", (object,), {"_busy": False})(),
    port=8765,
)

lan_url = primary_remote_url(urls)
print(f"\n  Lumo Ready — {lan_url}")
print(f"  Token: {bridge.token[:16]}...\n")

try:
    while True:
        time.sleep(3600)
except KeyboardInterrupt:
    print("\n  Shutting down...")
