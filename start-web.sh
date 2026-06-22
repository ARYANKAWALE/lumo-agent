#!/bin/bash
# Start Lumo agent
cd "$(dirname "$0")"
source .venv/bin/activate 2>/dev/null
python agent.py
