"""Scaffold a new tool or agent for the Lumo project.

Usage:
  /scaffold tool <name>
  /scaffold agent <name>
  /scaffold skill <name>
"""

import pathlib
from typing import Any

PROJECT_ROOT = pathlib.Path.cwd()


def handle(command: str, args: list[str]) -> str:
    if not args:
        return "Usage: /scaffold tool|agent|skill <name>"

    kind = args[0]
    if len(args) < 2:
        return f"Usage: /scaffold {kind} <name>"

    name = args[1]
    name_lower = name.lower().replace("-", "_")

    handlers = {
        "tool": _scaffold_tool,
        "agent": _scaffold_agent,
        "skill": _scaffold_skill,
    }

    handler = handlers.get(kind)
    if not handler:
        return f"Unknown type: {kind}. Use: tool, agent, or skill."

    return handler(name_lower, name)


def _scaffold_tool(name: str, display: str) -> str:
    path = PROJECT_ROOT / "lumo" / "tools" / f"{name}.py"
    if path.exists():
        return f"Tool already exists: {path}"

    content = f'''"""
{display} tool — auto-scaffolded.
"""
from __future__ import annotations

from typing import Any


def register_tool() -> dict[str, Any]:
    """Register this tool with the tool system."""
    return {{
        "name": "{name}",
        "description": "TODO: describe {display}",
        "parameters": {{
            "type": "object",
            "properties": {{}},
        }},
    }}


async def handle(args: dict[str, Any]) -> str:
    """Execute the tool."""
    return "TODO: implement {display}"
'''
    path.write_text(content)
    return f"Created tool: {path}"


def _scaffold_agent(name: str, display: str) -> str:
    agents_dir = PROJECT_ROOT / ".lumo" / "agents"
    agents_dir.mkdir(parents=True, exist_ok=True)
    path = agents_dir / f"{name}.json"
    if path.exists():
        return f"Agent already exists: {path}"

    content = {{
        "name": name,
        "description": f"{display} agent — auto-scaffolded",
        "instructions": f"You are the {display} agent. TODO: add instructions.",
        "model": "sonnet-4-6",
    }}
    import json
    path.write_text(json.dumps(content, indent=2))
    return f"Created agent: {path}"


def _scaffold_skill(name: str, display: str) -> str:
    skills_dir = PROJECT_ROOT / ".lumo" / "skills"
    skills_dir.mkdir(parents=True, exist_ok=True)
    path = skills_dir / f"{name}.md"
    if path.exists():
        return f"Skill already exists: {path}"

    content = f"""# {display} Skill

TODO: describe the knowledge or behavior this skill provides.

## Guidelines
- (add guidelines here)
"""
    path.write_text(content)
    return f"Created skill: {path}"
