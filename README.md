# Lumo — Your Terminal AI Assistant

**Your AI terminal assistant.**  
Chat, run tools, edit files, execute shell commands, and control macOS — all from one TUI.

---

## ✨ Overview

Lumo is a **terminal-native AI agent** that lives in your terminal. You talk to it, it uses tools — reads/writes files, runs shell commands, searches code, uses git, controls macOS apps, OCRs images, browses the web — and gets work done right where your code lives.

> **No web UI, no daemon.** Just `lumo` in your project folder.

---

## 🚀 Quick Start

**macOS without Python 3.10+** (install Python, then Lumo):

```bash
brew install python@3.11
curl -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash
source ~/.zshrc
lumo
```

**macOS / Linux (already have Python 3.10+):**

```bash
curl -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash
source ~/.zshrc   # or ~/.bashrc
lumo
```

**Windows (PowerShell / Windows Terminal):**

```powershell
irm https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1 | iex
# open a new terminal, then:
lumo
```

> Requires Python 3.10+ and git on PATH. The Windows installer sets everything
> up under your user profile — no admin rights needed.

---

## 🧰 Features

| Feature | Description |
|---|---|
| 💬 Interactive TUI | Rich terminal UI with markdown rendering, syntax-highlighted code, panels, and streaming responses |
| 🔐 Multi-Provider Auth | Anthropic (API key / OAuth), OpenRouter, OpenCode Go, OpenCode Zen, or the free Lumo tier |
| 📁 File Operations | Read, write, edit files. List directories, glob, rank files, search code with ripgrep |
| 🐚 Shell Access | Run any shell command, view output inline |
| ⎇ Git Integration | Status, diff, log — all from the chat |
| 🖥️ macOS Control | Launch/focus/quit apps, click UI elements, type text, run AppleScript, clipboard, notifications |
| 🌐 Web Access | Search the web and fetch URLs. Verified search cross-checks multiple sources |
| 🧠 Persistent Memory | Remembers facts about you across sessions |
| 📊 Cost Tracking | `/cost` shows token usage and estimated USD spend per session |
| 🔌 MCP Support | Model Context Protocol — connect external tools and data sources |
| 🎨 Themes | Multiple built-in themes, easily extensible |

---

## ✅ Requirements

- **Python 3.10+**
- **macOS** — required for macOS control features. Core agent works on any platform.
- **Free tier** works immediately with no API key. For Anthropic/OpenRouter/etc., bring your own key.

---

## 📦 Installation

### One-command install (recommended)

**macOS / Linux:**

```bash
curl -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1 | iex
```

After install, open a **new terminal**, go to any project, and run:

```bash
lumo
```

### Development setup

```bash
git clone https://github.com/ARYANKAWALE/lumo-agent.git
cd lumo-agent
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
lumo --help
```

**Run the agent:**

```bash
lumo           # TUI mode (default)
lumo --help    # see all options
```

---

## 🎮 Usage

```bash
lumo
```

Run it from the **folder you want it to work in**. The status bar shows the current project path — all file operations, code searches, and shell commands are scoped to that directory.

### First run

On first launch, you'll be prompted to authenticate. Or just start using the free tier immediately.

### ⌨️ Slash Commands

| Command | What it does |
|---|---|
| `/help` | List all commands |
| `/model <name>` | Switch models |
| `/agent` | Open the agent picker |
| `/skill` | Open the skill browser |
| `/cost` | Show token usage + estimated USD cost |
| `/clear` | Reset the conversation |
| `/logout` | Clear saved credentials |
| `/theme` | Switch themes |

---

## ⚙️ Environment Variables

| Variable | What it does | Default |
|---|---|---|
| `ANTHROPIC_API_KEY` | Use this key instead of the stored one | — |
| `CLAUDE_MODEL` | Override default model | `sonnet-4-6` |
| `LUMO_MAX_PARALLEL_TOOLS` | Max concurrent tool workers | 64 |
| `LUMO_HTTP_READ_TIMEOUT` | Streaming response timeout (s) | 240-600 |
| `LUMO_STREAM_REPLY` | Set to `0` to disable live streaming | 1 |

---

## 🗂️ Project Layout

```
lumo-agent/
├── agent.py                # Entry point
├── pyproject.toml          # Package config
├── lumo/                   # Main package
│   ├── cli.py              # CLI entry point
│   ├── main.py             # Core send-and-loop logic
│   ├── state.py            # Module-level shared state
│   ├── auth/               # Multi-provider authentication
│   ├── tools/              # Tool implementations
│   ├── repl/               # Streaming + rendering
│   ├── tui/                # Textual TUI app
│   ├── commands/           # Slash command handlers
│   ├── storage/            # Persistence layer
│   ├── mcp/                # MCP server management
│   └── constants/          # Paths, models, prompts
├── scripts/                # Install scripts
└── tests/                  # Unit tests
```

---

## Architecture

Lumo is built as a **multi-provider AI agent** with dynamic tool selection, persistent memory, streaming responses, and a rich terminal UI built on [Textual](https://textual.textualize.io/).

**Core loop:**
1. User input → tool/router.py selects relevant tools → API call with streaming
2. Response rendered inline (text + thinking blocks)
3. Tool calls dispatched in parallel via ThreadPoolExecutor
4. Results appended to conversation history, loop continues until `end_turn`

---

Built with ❤️ by [Aryan Kawale](https://github.com/ARYANKAWALE/lumo-agent)

[GitHub](https://github.com/ARYANKAWALE/lumo-agent) · [Issues](https://github.com/ARYANKAWALE/lumo-agent/issues)
