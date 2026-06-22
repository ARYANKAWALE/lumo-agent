# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Set up development environment (run from repo root, one step at a time)
python3 -m venv .venv
source .venv/bin/activate    # Windows: .venv\Scripts\activate
pip install -e .             # installs deps + registers `lumo`
lumo --help                  # verify CLI

# Run the TUI (default)
lumo
# or:
python agent.py

# Run legacy Rich REPL
python agent.py --legacy

# Run unit tests
pip install pytest
python -m pytest tests/ -q
```

`pip install -r requirements.txt` installs libraries only (no `lumo` entry point). Prefer `pip install -e .` for local development. See `requirements.txt` header for the full verified sequence.

## Environment Variables

- `ANTHROPIC_API_KEY` — bypass auth prompt (pins provider to Anthropic)
- `OPENROUTER_API_KEY` — OpenRouter key (pins provider to OpenRouter if no Anthropic state exists)
- `OPENCODE_API_KEY` — OpenCode Go key
- `OPENCODE_ZEN_API_KEY` — OpenCode Zen key
- `LUMO_PROVIDER` — pin provider explicitly: `anthropic`, `openrouter`, `opencode`, or `opencode_zen`
- `CLAUDE_MODEL` — override default model (default: `sonnet-4-6`)
- `LUMO_MAX_PARALLEL_TOOLS` — max concurrent tool workers (default/cap: 64)
- `LUMO_BUNDLE_MAX_CHARS` — max chars in resolve_context/read_bundle output (default: 120000)
- `LUMO_BUNDLE_PER_FILE_MAX` — per-file cap inside a bundle (default: 20000)
- `LUMO_BUNDLE_MODE` — default for resolve_context: `full` | `skeleton` | `manifest` (default: skeleton)
- `LUMO_BUNDLE_MODE_READ` — default for read_bundle (default: full)
- `LUMO_HTTP_READ_TIMEOUT` — streaming response timeout in seconds (default: 240 OpenRouter, 600 direct)
- `LUMO_HTTP_CONNECT_TIMEOUT` — connection timeout (default: 30)
- `LUMO_STREAM_REPLY` — set to `0` to disable live streaming of assistant text

## Architecture

`agent.py` is a thin entrypoint that routes to either `lumo/tui/app.py` (Textual TUI, default) or `lumo/main.py` (Rich REPL, `--legacy`).

### Package layout (`lumo/`)

| Subpackage | Role |
|---|---|
| `auth/` | Auth orchestration: API key, OAuth PKCE, OpenRouter, OpenCode, unified client factory |
| `tools/` | All tool implementations + schema routing |
| `tools/router.py` | Dynamic tool selection |
| `tools/schemas_core.py` / `schemas_mac.py` | JSON schema definitions for tool groups |
| `repl/` | Stream handling, response rendering, hallucination guard, context trimming |
| `tui/` | Textual app, command palette, session/model/agent/skill pickers, MCP modal |
| `commands/` | Slash command handlers |
| `storage/` | SQLite sessions, user memory, agents, skills, custom commands, settings |
| `mcp/` | MCP server management |
| `utils/` | Shared helpers |
| `state.py` | Module-level mutable globals |
| `constants/` | Paths, model names, OAuth endpoints, system prompt, provider identifiers |
