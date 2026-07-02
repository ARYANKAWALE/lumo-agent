#!/usr/bin/env bash
# ── Full Setup Script ────────────────────────────────────────────────────
# Run this to bootstrap the entire dev environment from scratch.
set -euo pipefail

cd "$(dirname "$0")/.."

echo "═══ Lumo Full Setup ═══"

# 1. Python virtual environment
echo "── Python venv ──"
if [ ! -d .venv ]; then
    python3 -m venv .venv
    echo "  Created .venv"
else
    echo "  .venv already exists"
fi
source .venv/bin/activate

# 2. Dependencies
echo "── Python deps ──"
pip install --quiet --upgrade pip
pip install --quiet -r requirements.txt
pip install --quiet -e .
pip install --quiet pytest pytest-asyncio pytest-cov mypy ruff

# 3. Git hooks
echo "── Git hooks ──"
if [ -d .git/hooks ]; then
    cat > .git/hooks/pre-commit << 'HOOK'
#!/bin/sh
ruff check lumo/ tests/ 2>/dev/null
python -m pytest tests/ -q --tb=short 2>/dev/null
HOOK
    chmod +x .git/hooks/pre-commit
    echo "  Pre-commit hook installed"
fi

# 4. MCP server setup
echo "── MCP servers ──"
echo "  To enable MCP servers, ensure node/npx are in PATH, then:"
echo "    npx @modelcontextprotocol/server-filesystem ..."
echo "  (Configured in .mcp.json)"

echo ""
echo "✅ Setup complete. Run: source .venv/bin/activate && make run"
