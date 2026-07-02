#!/usr/bin/env bash
# ── Lumo Performance Benchmark ───────────────────────────────────────────
# Measures startup time, tool execution, and import overhead.
set -euo pipefail

cd "$(dirname "$0")/.."
echo "═══ Lumo Benchmark ═══"
echo ""

# Python import time
echo "── Import times ──"
for mod in rich textual anthropic openai mcp; do
    TIMING=$(python3 -X importtime -c "import $mod" 2>&1 | tail -1 | awk '{print $1}' || echo "N/A")
    echo "  $mod: ${TIMING:-unknown}"
done

# Agent startup (headless)
echo ""
echo "── Agent startup ──"
START=$(date +%s%N)
timeout 5 python3 -c "
from lumo.bootstrap import configure_lumo
configure_lumo(provider='opencode_zen', model='claude-sonnet-4-6')
print('Bootstrapped OK')
" 2>&1 || echo "  (timeout or error)"
END=$(date +%s%N)
ELAPSED=$(( (END - START) / 1000000 ))
echo "  Bootstrap: ${ELAPSED}ms"

# Test suite
echo ""
echo "── Test suite ──"
START=$(date +%s%N)
python3 -m pytest tests/ -q --tb=no -x 2>&1 | tail -3 || true
END=$(date +%s%N)
ELAPSED=$(( (END - START) / 1000000 ))
echo "  Test time: ${ELAPSED}ms"

# Git
echo ""
echo "── Repo size ──"
git count-objects -vH 2>/dev/null | grep -E "size-pack|count" || true
du -sh --exclude=.venv --exclude=node_modules . 2>/dev/null

echo ""
echo "═══ Done ═══"
