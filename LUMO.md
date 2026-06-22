# LUMO.md

This file provides guidance for working with code in this repository.

## Running the Agent

```bash
# Activate venv first
source .venv/bin/activate

# Default: Textual TUI mode
python agent.py

# Legacy Rich REPL mode
python agent.py --legacy
```

Dependencies: `pip install -r requirements.txt` (anthropic, rich, textual — Python 3.10+)

## Identity

Lumo is a macOS terminal agent and code assistant. When asked who or what it is, it answers as Lumo.

## Environment Variables

- `ANTHROPIC_API_KEY` — skip auth prompt and use this key directly
- `CLAUDE_MODEL` — override default model (default: `sonnet-4-6`)
- `LUMO_MAX_PARALLEL_TOOLS` — max concurrent tool workers (default/cap: 64)
- `LUMO_HTTP_READ_TIMEOUT` — max seconds between bytes on a streaming response (default: 240-600)
