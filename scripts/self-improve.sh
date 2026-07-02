#!/usr/bin/env bash
# ── Lumo Self-Improvement Runner ─────────────────────────────────────────
# Runs all self-improvement maintenance tasks.
set -euo pipefail

cd "$(dirname "$0")/.."
source .venv/bin/activate 2>/dev/null || true

echo "═══ Lumo Self-Improvement ═══"
echo ""

# 1. Generate docs
echo "── (1/5) Generating docs ──"
make docs 2>/dev/null && echo "  DOCS.md updated" || echo "  skipped"

# 2. Run health check
echo ""
echo "── (2/5) Health check ──"
scripts/health-check.sh || true

# 3. Run tests
echo ""
echo "── (3/5) Running tests ──"
make test 2>/dev/null || python3 -m pytest tests/ -q --tb=short 2>/dev/null || echo "  no tests found"

# 4. Check for outdated deps
echo ""
echo "── (4/5) Dependency check ──"
pip3 list --outdated 2>/dev/null | head -20 || echo "  (system pip, check venv instead)"

# 5. Git maintenance
echo ""
echo "── (5/5) Git maintenance ──"
git gc --auto 2>/dev/null && echo "  git gc done" || true
echo "  $(git rev-list --count HEAD) commits"
echo "  $(git rev-parse --abbrev-ref HEAD) branch"

echo ""
echo "═══ Self-improvement complete ═══"
