#!/usr/bin/env bash
# ── Lumo Health Check ────────────────────────────────────────────────────
set -euo pipefail

PASS=0
FAIL=0

check() {
    local desc="$1"
    shift
    if "$@" &>/dev/null; then
        echo "  ✅ $desc"
        PASS=$((PASS+1))
    else
        echo "  ❌ $desc"
        FAIL=$((FAIL+1))
    fi
}

echo "═══ Lumo Health Check ═══"
echo ""

echo "── Python ──"
check "python3 available" python3 --version
check "venv exists" test -f .venv/bin/python
check "anthropic package" .venv/bin/python -c "import anthropic" 2>/dev/null || \
    check "anthropic package (system)" python3 -c "import anthropic" 2>/dev/null || true
check "rich package" python3 -c "import rich"
check "textual package" python3 -c "import textual"
check "mcp package" python3 -c "import mcp"

echo ""
echo "── Git ──"
check "git available" git --version
check "git repo" git rev-parse --git-dir
check "no uncommitted changes" git diff --quiet

echo ""
echo "── Files ──"
check "agent.py exists" test -f agent.py
check "pyproject.toml exists" test -f pyproject.toml
check ".mcp.json exists" test -f .mcp.json
check "Makefile exists" test -f Makefile

echo ""
echo "── Environment ──"
check "ANTHROPIC_API_KEY set" test -n "${ANTHROPIC_API_KEY:-}"
check "OPENROUTER_API_KEY set" test -n "${OPENROUTER_API_KEY:-}"

echo ""
echo "═══ Results: $PASS passed, $FAIL failed ═══"
exit $FAIL
