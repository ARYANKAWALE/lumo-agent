# Testing Guide Skill

## Running Tests
```bash
make test            # Full suite
make test-cov        # With coverage
make test-watch      # Watch mode
pytest tests/ -q -k "test_name"  # Single test
```

## Writing Tests
- Place tests in `tests/` mirroring `lumo/` structure
- Async tests: decorate with `@pytest.mark.asyncio`
- Use fixtures from `tests/conftest.py` if it exists
- Mock external APIs (Anthropic, OpenRouter) for unit tests
- Test error paths — not just happy paths

## Coverage Goals
- Core logic (tools, auth, storage): 90%+
- UI (TUI, REPL): 60%+
- MCP layer: 80%+
