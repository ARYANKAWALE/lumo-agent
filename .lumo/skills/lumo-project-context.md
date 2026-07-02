# Lumo Project Context Skill

When working in the Lumo agent project, always apply the following context:

## Core Architecture
- Entry: `agent.py` → TUI (`lumo/tui/app.py`) or Rich REPL (`lumo/main.py`)
- Config: `~/.config/lumo-agent/` for user data
- MCP: `.mcp.json` for project-scoped servers
- Storage: SQLite via `lumo/storage/`
- Tools: `lumo/tools/` — each tool has a `register_tool()` and `handle()`

## Development Commands
- Setup: `make setup`
- Run: `make run`
- Test: `make test`
- Lint: `make lint`
- Docs: `make docs`
- Health: `scripts/health-check.sh`

## Coding Conventions
- Python 3.10+, async-first for I/O
- Type hints required on all public functions
- Error returns: `(result, error_string)` tuples
- Imports: stdlib → third-party → local (alphabetical)
- snake_case functions/vars, PascalCase classes, UPPER_CASE constants

## Key Environment Variables
ANTHROPIC_API_KEY, OPENROUTER_API_KEY, LUMO_PROVIDER, CLAUDE_MODEL

## MCP
Add new servers to `.mcp.json` under the `servers` key.
Run `npx -y @modelcontextprotocol/server-<name>` for stdio servers.
