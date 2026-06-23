#!/usr/bin/env python3
"""
Telegram bot for Lumo — bridges Telegram messages to a running Lumo web server.

Usage:
    1. Start Lumo in web mode:   lumo-web
    2. In another terminal:       python -m lumo.telegram_bot

Commands in Telegram:
    /start   — Help
    /mode    — Toggle shared / Telegram-only
    /status  — Check connection
    /new     — Fresh session
    /cancel  — Cancel current response
"""

from __future__ import annotations

import asyncio
import logging
import os
import platform
import time
from pathlib import Path
from typing import Any

import httpx

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("lumo-telegram")

LUMO_URL = os.environ.get("LUMO_URL", "http://localhost:8765")
LUMO_BRIDGE_TOKEN = os.environ.get("LUMO_BRIDGE_TOKEN", "")
TOKEN_FILE = Path.home() / ".lumo" / "telegram_token.txt"

TELEGRAM_MAX_MSG = 4000


class LumoClient:
    """HTTP client for the Lumo web server."""

    def __init__(self, base_url: str, token: str) -> None:
        self.base_url = base_url.rstrip("/")
        self.token = token
        self._client = httpx.Client(base_url=self.base_url, timeout=10.0, follow_redirects=True)
        self._headers = {"Authorization": f"Bearer {token}"}

    def _update_token(self, new_token: str) -> None:
        self.token = new_token
        self._headers = {"Authorization": f"Bearer {new_token}"}
        logger.info("Token updated from server auto-discovery")

    def _discover_token(self) -> str | None:
        """Fetch / which redirects to /?token=... — extract the token from URL."""
        try:
            resp = self._client.get("/", follow_redirects=True)
            url = str(resp.url)
            if "token=" in url:
                tok = url.split("token=")[-1].split("&")[0].split("#")[0]
                if tok:
                    self._update_token(tok)
                    return tok
        except Exception:
            pass
        return None

    def ensure_auth(self) -> bool:
        if self._check_auth():
            return True
        discovered = self._discover_token()
        if discovered:
            return True
        return False

    def _check_auth(self) -> bool:
        try:
            r = self._client.get("/api/state", headers=self._headers)
            return r.status_code == 200
        except Exception:
            return False

    def post_prompt(self, text: str) -> bool:
        self.ensure_auth()
        for attempt in range(3):
            try:
                r = self._client.post("/api/prompt", json={"text": text}, headers=self._headers)
                if r.status_code == 200:
                    return bool(r.json().get("ok"))
                if r.status_code == 401:
                    self._discover_token()
            except Exception as e:
                logger.warning("post_prompt attempt %d: %s", attempt + 1, e)
            time.sleep(1)
        return False

    def cancel(self) -> bool:
        self.ensure_auth()
        try:
            r = self._client.post("/api/cancel", json={}, headers=self._headers)
            return bool(r.json().get("ok"))
        except Exception:
            return False

    def set_silent(self, silent: bool) -> bool:
        self.ensure_auth()
        try:
            r = self._client.post("/api/silent", json={"silent": silent}, headers=self._headers)
            return bool(r.json().get("ok"))
        except Exception:
            return False

    def get_state(self) -> dict[str, Any]:
        self.ensure_auth()
        r = self._client.get("/api/state", headers=self._headers)
        return r.json()

    def get_last_assistant_text(self) -> str | None:
        state = self.get_state()
        for msg in reversed(state.get("messages", [])):
            if msg.get("role") != "assistant":
                continue
            text = msg.get("text", "")
            if text and text.strip():
                return text.strip()
        return None

    def ping(self) -> bool:
        return self._check_auth()


def strip_long_code(text: str) -> str:
    lines = text.split("\n")
    out = []
    in_code = False
    code_count = 0
    for line in lines:
        if line.startswith("```"):
            in_code = not in_code
            code_count = 0
            out.append(line)
        elif in_code:
            code_count += 1
            if code_count > 60:
                if code_count == 61:
                    out.append("  ... (truncated)")
                continue
            out.append(line)
        else:
            out.append(line)
    return "\n".join(out)


def split_message(text: str, max_len: int = TELEGRAM_MAX_MSG) -> list[str]:
    text = strip_long_code(text)
    if len(text) <= max_len:
        return [text]
    chunks = []
    while text:
        if len(text) <= max_len:
            chunks.append(text)
            break
        idx = text.rfind("\n\n", 0, max_len)
        if idx == -1:
            idx = text.rfind("\n", 0, max_len)
        if idx == -1:
            idx = text.rfind(" ", 0, max_len)
        if idx == -1 or idx < max_len // 2:
            idx = max_len
        chunks.append(text[:idx].strip())
        text = text[idx:].strip()
    return chunks


def run_bot(lumo: LumoClient, bot_token: str) -> None:
    try:
        from telegram import Update
        from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
    except ImportError:
        print("❌ python-telegram-bot not installed. Run: pip install python-telegram-bot")
        return

    chat_busy: dict[int, bool] = {}
    chat_silent: dict[int, bool] = {}

    async def start_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        mode = "🔇 Telegram-only" if chat_silent.get(update.effective_chat.id) else "🔊 Shared"
        await update.message.reply_text(
            f"🤖 *Lumo — Telegram Bot*\n\n"
            f"Mode: {mode}\n\n"
            "Commands:\n"
            "`/start`  — This message\n"
            "`/mode`   — Toggle shared / Telegram-only\n"
            "`/new`    — Fresh conversation\n"
            "`/status` — Connection info\n"
            "`/cancel` — Stop current response",
            parse_mode="Markdown",
        )

    async def mode_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        chat_id = update.effective_chat.id
        current = chat_silent.get(chat_id, False)
        new_mode = not current
        chat_silent[chat_id] = new_mode
        lumo.set_silent(new_mode)
        if new_mode:
            await update.message.reply_text("🔇 *Telegram-only mode*", parse_mode="Markdown")
        else:
            await update.message.reply_text("🔊 *Shared mode*", parse_mode="Markdown")

    async def status_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        ok = lumo.ping()
        if ok:
            s = lumo.get_state()
            model = s.get("model", "unknown")
            msgs = len(s.get("messages", []))
            mode = "🔇 Telegram-only" if chat_silent.get(update.effective_chat.id) else "🔊 Shared"
            await update.message.reply_text(
                f"✅ *Connected*\nModel: `{model}`\nMessages: {msgs}\nMode: {mode}",
                parse_mode="Markdown",
            )
        else:
            await update.message.reply_text("❌ *Cannot reach Lumo*", parse_mode="Markdown")

    async def new_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        chat_id = update.effective_chat.id
        chat_busy.pop(chat_id, None)
        lumo.cancel()
        await update.message.reply_text("🔄 Fresh session started!")

    async def cancel_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        chat_id = update.effective_chat.id
        chat_busy[chat_id] = False
        lumo.cancel()
        await update.message.reply_text("⏹ Cancelled.")

    async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
        chat_id = update.effective_chat.id
        text = update.message.text.strip()
        if not text:
            return
        if chat_busy.get(chat_id):
            return

        chat_busy[chat_id] = True
        await context.bot.send_chat_action(chat_id=chat_id, action="typing")

        try:
            if not lumo.post_prompt(text):
                logger.warning("post_prompt failed for chat %s", chat_id)
                chat_busy[chat_id] = False
                return

            reply = lumo.get_last_assistant_text()
            if reply:
                for chunk in split_message(reply):
                    try:
                        await update.message.reply_text(chunk)
                    except Exception:
                        await update.message.reply_text(chunk[:TELEGRAM_MAX_MSG])
        except Exception as e:
            logger.exception("Error processing message")
        finally:
            chat_busy[chat_id] = False

    app = Application.builder().token(bot_token).build()
    app.add_handler(CommandHandler("start", start_cmd))
    app.add_handler(CommandHandler("mode", mode_cmd))
    app.add_handler(CommandHandler("status", status_cmd))
    app.add_handler(CommandHandler("new", new_cmd))
    app.add_handler(CommandHandler("cancel", cancel_cmd))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))

    print(f"🤖 Lumo Telegram Bot running...")
    print(f"   Server: {lumo.base_url}")
    print(f"   Press Ctrl+C to stop.\n")
    app.run_polling(allowed_updates=["messages"])


def get_bot_token() -> str:
    env = os.environ.get("LUMO_TELEGRAM_BOT_TOKEN", "").strip()
    if env:
        return env
    if TOKEN_FILE.exists():
        return TOKEN_FILE.read_text().strip()
    print("📱 Telegram Bot Token (from @BotFather):")
    token = input("   Token: ").strip()
    if token:
        TOKEN_FILE.parent.mkdir(parents=True, exist_ok=True)
        TOKEN_FILE.write_text(token)
    return token


def get_bridge_token() -> str:
    if LUMO_BRIDGE_TOKEN:
        return LUMO_BRIDGE_TOKEN
    env = os.environ.get("LUMO_BRIDGE_TOKEN", "").strip()
    if env:
        return env
    f = Path.home() / ".lumo" / "bridge_token.txt"
    if f.exists():
        return f.read_text().strip()
    print("\n🔑 Lumo Bridge Token (from lumo-web output):")
    token = input("   Token: ").strip()
    if token:
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(token)
    return token


def main() -> None:
    if platform.system() == "Windows":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())

    print("╔══════════════════════════════════════╗")
    print("║    Lumo — Telegram Bot Bridge       ║")
    print("╚══════════════════════════════════════╝")

    bot_token = get_bot_token()
    bridge_token = get_bridge_token()

    if not bot_token:
        print("❌ No Telegram bot token")
        return
    if not bridge_token:
        print("❌ No Lumo bridge token. Start lumo-web and copy the token.")
        return

    lumo = LumoClient(LUMO_URL, bridge_token)

    if not lumo.ping():
        print(f"\n⚠  Cannot reach Lumo at {LUMO_URL}")
        print("   Make sure lumo-web is running.\n")
        yn = input("   Continue? [y/N]: ").strip().lower()
        if yn != "y":
            return

    try:
        run_bot(lumo, bot_token)
    except KeyboardInterrupt:
        print("\nShutting down...")


if __name__ == "__main__":
    main()
