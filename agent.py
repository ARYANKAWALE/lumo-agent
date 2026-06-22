#!/usr/bin/env python3
"""
agent.py — Terminal agent (thin entrypoint).

The implementation lives in the `lumo` package. See
`lumo/main.py` for the REPL entry point.
"""


if __name__ == "__main__":
    from lumo.cli import main

    main()
