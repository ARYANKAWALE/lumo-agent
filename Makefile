# Lumo Agent — Makefile
# Targets: setup, run, test, lint, clean, deploy, docs, backup

.PHONY: setup run test lint clean deploy docs backup shell

# ── Setup ────────────────────────────────────────────────────────────────

setup: setup-venv setup-deps setup-hooks

setup-venv:
	python3 -m venv .venv
	@echo "Virtual env created. Activate: source .venv/bin/activate"

setup-deps:
	pip install -r requirements.txt
	pip install -e .
	pip install pytest pytest-asyncio pytest-cov mypy ruff

setup-hooks:
	@echo "Setting up git hooks..."
	@if [ -d .git/hooks ]; then \
		echo '#!/bin/sh\nruff check . && pytest tests/ -q' > .git/hooks/pre-commit; \
		chmod +x .git/hooks/pre-commit; \
		echo "Pre-commit hook installed: ruff + pytest"; \
	fi

# ── Run ──────────────────────────────────────────────────────────────────

run:
	source .venv/bin/activate && python agent.py

run-legacy:
	source .venv/bin/activate && python agent.py --legacy

run-web:
	source .venv/bin/activate && python -m lumo.web_standalone

run-telegram:
	source .venv/bin/activate && python -m lumo.telegram_bot

# ── Test ─────────────────────────────────────────────────────────────────

test:
	python -m pytest tests/ -q -v --tb=short

test-cov:
	python -m pytest tests/ -q --cov=lumo --cov-report=term --cov-report=html

test-watch:
	@echo "Watching for changes (requires inotifywait)..."
	while true; do \
		inotifywait -qr -e modify -e create -e delete --exclude '.venv|__pycache__|.git' .; \
		python -m pytest tests/ -q --tb=short; \
	done

# ── Lint ─────────────────────────────────────────────────────────────────

lint:
	ruff check lumo/ tests/
	ruff format --check lumo/ tests/

lint-fix:
	ruff check --fix lumo/ tests/
	ruff format lumo/ tests/

typecheck:
	mypy lumo/ --ignore-missing-imports

# ── Clean ────────────────────────────────────────────────────────────────

clean:
	rm -rf __pycache__ .pytest_cache *.egg-info dist build
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type f -name "*.pyc" -delete

clean-all: clean
	rm -rf .venv node_modules

# ── Docs ─────────────────────────────────────────────────────────────────

docs:
	@echo "Generating project documentation..."
	@python3 -c "
import ast, pathlib, sys
docs = []
for f in sorted(pathlib.Path('lumo').rglob('*.py')):
    if '/__' in str(f) or '.venv' in str(f): continue
    try:
        tree = ast.parse(f.read_text())
        classes = [n.name for n in ast.walk(tree) if isinstance(n, ast.ClassDef)]
        funcs = [n.name for n in ast.walk(tree) if isinstance(n, ast.FunctionDef) and not n.name.startswith('_')]
        if classes or funcs:
            docs.append(f'## {f}\n- Classes: {', '.join(classes)}\n- Functions: {', '.join(funcs)}')
    except: pass
pathlib.Path('DOCS.md').write_text('# Lumo Agent — API Overview\n\n' + '\n\n'.join(docs))
print('DOCS.md generated')
	"

# ── Deploy ───────────────────────────────────────────────────────────────

deploy:
	@echo "Deploying latest version..."
	git push origin main
	@echo "Done. Run 'git tag vX.Y.Z && git push origin vX.Y.Z' to release."

# ── Backup ───────────────────────────────────────────────────────────────

backup:
	@mkdir -p backups
	@TSTAMP=$$(date +%Y%m%d_%H%M%S); \
	tar czf "backups/lumo-agent-$$TSTAMP.tar.gz" \
		--exclude=.venv --exclude=__pycache__ --exclude=node_modules \
		--exclude=.git --exclude=*.pyc \
		. && echo "Backup: backups/lumo-agent-$$TSTAMP.tar.gz"

# ── Health ───────────────────────────────────────────────────────────────

health:
	@echo "=== Python ==="
	python3 --version
	@echo "=== Git ==="
	git --version
	@echo "=== Dependencies ==="
	pip3 list 2>/dev/null | grep -iE 'anthropic|openai|rich|textual|mcp' || echo "(check venv)"
	@echo "=== Repo ==="
	git status --short
	@echo "=== Disk ==="
	du -sh . --exclude=.venv --exclude=node_modules 2>/dev/null

# ── Interactive Shell ────────────────────────────────────────────────────

shell:
	@echo "Activating venv and starting shell..."
	@bash --init-file <(echo "source .venv/bin/activate; echo 'Lumo dev shell ready'")

# ── Scaffold: Create a new Python tool/file ──────────────────────────────

scaffold-tool:
	@read -p "Tool name (snake_case): " name; \
	cat > "lumo/tools/$$name.py" << TOOL_EOF \
	\"\"\"$$name tool.\"\"\"\
	from __future__ import annotations\
	\
	\
	def register_tool() -> dict:\
	    return {\
	        \"name\": \"$$name\",\
	        \"description\": \"TODO\",\
	        \"parameters\": {\
	            \"type\": \"object\",\
	            \"properties\": {},\
	        },\
	    }\
	\
	\
	async def handle(args: dict) -> str:\
	    return \"TODO\"\
	TOOL_EOF
	@echo "Created lumo/tools/$$name.py"
