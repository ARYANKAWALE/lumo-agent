# Lumo Agent — Developer Guide

## Quick Start

```bash
# One-shot setup
make setup          # creates .venv, installs deps, sets up git hooks
source .venv/bin/activate
make run            # starts the TUI
```

## Common Tasks

| Task | Command |
|------|---------|
| Run TUI | `make run` |
| Run Web UI | `make run-web` |
| Run Telegram bot | `make run-telegram` |
| Run tests | `make test` |
| Run with coverage | `make test-cov` |
| Lint check | `make lint` |
| Auto-fix lint | `make lint-fix` |
| Generate docs | `make docs` |
| Create backup | `make backup` |
| Health check | `scripts/health-check.sh` |
| Full setup | `scripts/setup-full.sh` |
| Benchmark | `scripts/benchmark.sh` |
| Release | `scripts/deploy.sh [patch\|minor\|major]` |

## Architecture

```
agent.py                 → Entry: routes to TUI or Rich REPL
lumo/
├── tools/               → Tool implementations + schemas
├── auth/                → API key / OAuth / provider factory
├── repl/                → Stream handling, response rendering, context
├── tui/                 → Textual app, command palette, MCP modal
├── mcp/                 → MCP server management (config, registry, scope)
├── storage/             → SQLite sessions, memory, skills, agents
├── commands/            → Slash command handlers
├── utils/               → Shared helpers (logging, etc.)
├── constants/           → Paths, models, providers, system prompt
├── web/                 → Web UI server
├── state.py             → Module-level mutable globals
├── cli.py               → CLI entry points
└── bootstrap.py         → One-shot startup configuration
```

## Key Decisions

- **Async-first** for I/O (tool calls, MCP, HTTP streaming)
- **Sync** for CPU-bound stdlib operations
- **Error convention**: return `(result, error_string)` tuples
- **Logging**: use `log()` from `lumo/utils/log.py`
- **State**: module-level mutables in `lumo/state.py`

## MCP System

- **Project scope**: `.mcp.json` in repo root (auto-loaded)
- **Global scope**: `~/.config/lumo-agent/mcp.json` (toggle with `/mcp global on`)
- Also reads from `~/.claude.json`, `~/.cursor/mcp.json`, etc. when global scope is on
- Server types: `stdio` (command+args) or `sse` (url+headers)

## Testing

```bash
make test           # pytest with verbose output
make test-cov       # with coverage report
make test-watch     # re-run on file changes
```

## Release Process

```bash
scripts/deploy.sh patch    # bump, tag, push (v1.0.0 → v1.0.1)
scripts/deploy.sh minor    # v1.0.0 → v1.1.0
scripts/deploy.sh major    # v1.0.0 → v2.0.0
```

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `ANTHROPIC_API_KEY` | Bypass auth, use Anthropic directly |
| `OPENROUTER_API_KEY` | Use OpenRouter provider |
| `OPENCODE_API_KEY` | OpenCode API key |
| `OPENCODE_ZEN_API_KEY` | OpenCode Zen API key |
| `LUMO_PROVIDER` | Pin provider: `anthropic`, `openrouter`, `opencode`, `opencode_zen` |
| `CLAUDE_MODEL` | Override model (default: `sonnet-4-6`) |
| `LUMO_MAX_PARALLEL_TOOLS` | Max concurrent tool workers (default: 64) |
| `LUMO_BUNDLE_MAX_CHARS` | Max char output for resolve_context/read_bundle |
| `LUMO_HTTP_READ_TIMEOUT` | Streaming response timeout (seconds) |
| `LUMO_STREAM_REPLY` | Set to `0` to disable live streaming |

## Pro Tips

- **Slash commands**: `/help`, `/model`, `/mcp`, `/agent`, `/skill`, `/memory`, `/session`
- **Agent configs**: stored in `~/.config/lumo-agent/agents/` or `.lumo/agents/`
- **Skills**: modular prompt extensions in `~/.config/lumo-agent/skills/` or `.lumo/skills/`
- **Session history**: SQLite at `~/.config/lumo-agent/sessions.db`
