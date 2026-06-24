import {
  MessageSquare, FileText, TerminalSquare, GitBranch, Monitor, Globe,
  Brain, Plug, CreditCard, Shield, Palette, Slash, Database, RefreshCw, Layers,
  Command, Layout, Wrench, Lock, Cpu, Settings,
  Github, Zap, Sparkles, Box, Network, Workflow,
} from 'lucide-react'

export const NAV = [
  { href: '#hero', label: 'home', chord: 'g h' },
  { href: '#capabilities', label: 'capabilities', chord: 'g c' },
  { href: '#architecture', label: 'architecture', chord: 'g a' },
  { href: '#providers', label: 'providers', chord: 'g p' },
  { href: '#install', label: 'install', chord: 'g i' },
  { href: '#faq', label: 'faq', chord: 'g f' },
]

export const STATS = [
  { icon: Cpu, value: '53+', label: 'built-in tools', accent: 'phosphor' },
  { icon: Network, value: '7', label: 'provider backends', accent: 'plasma' },
  { icon: Zap, value: '64x', label: 'parallel tool workers', accent: 'magenta' },
  { icon: Box, value: '100%', label: 'local · no telemetry', accent: 'warn' },
]

export const CAPABILITIES = [
  { icon: MessageSquare, title: 'Interactive TUI', desc: 'Rich Textual interface — markdown rendering, syntax-highlighted code, collapsible thinking panels, live streaming.', tag: 'ui' },
  { icon: FileText, title: 'File Operations', desc: 'Read, write, edit, glob, rank, ripgrep — full project context with smart bundling and budget-aware reads.', tag: 'core' },
  { icon: TerminalSquare, title: 'Shell Access', desc: 'Run any shell command, view output inline. Scoped to project directory. Timeout and retry configurable.', tag: 'core' },
  { icon: GitBranch, title: 'Git Integration', desc: 'Native status, diff, log without leaving the conversation. Branch-aware project context.', tag: 'vcs' },
  { icon: Shield, title: 'Multi-Provider Auth', desc: 'Anthropic (key/OAuth), OpenRouter, OpenCode Go, OpenCode Zen, OpenAI Codex, Kimchi, or the free Lumo tier.', tag: 'auth' },
  { icon: Globe, title: 'Web Access', desc: 'Search via DuckDuckGo, fetch URLs, cross-check facts with verified multi-source search (5–10 sources).', tag: 'net' },
  { icon: Brain, title: 'Persistent Memory', desc: 'Remembers facts across sessions. Save lessons learned from previous tasks for future recall.', tag: 'state' },
  { icon: Plug, title: 'MCP Support', desc: 'Model Context Protocol — connect external tools, databases, APIs as first-class agent resources.', tag: 'ext' },
  { icon: CreditCard, title: 'Cost Tracking', desc: '/cost shows token usage and estimated USD per session. Full transparency on every provider.', tag: 'ops' },
  { icon: Monitor, title: 'System Control', desc: 'Automate apps, type text, manage clipboard, send notifications, TTS — platform-native integration.', tag: 'os' },
  { icon: Palette, title: 'Themes', desc: 'Built-in themes — dark, light, neon, terminal. Switch anytime with /theme.', tag: 'ui' },
  { icon: Slash, title: 'Slash Commands', desc: '/help, /model, /agent, /skill, /clear, /cost, /logout, /theme — full command palette.', tag: 'ui' },
  { icon: Database, title: 'SQLite Persistence', desc: 'Sessions, memory, agents, skills, custom commands, settings — stored locally in SQLite.', tag: 'state' },
  { icon: RefreshCw, title: 'Streaming Response', desc: 'Real-time token streaming. Thinking blocks as collapsible panels. Live tool execution.', tag: 'core' },
  { icon: Layers, title: 'Context Bundling', desc: 'resolve_context and read_bundle load up to 20 files in one call with budget-aware limits.', tag: 'core' },
]

export const ARCH_STEPS = [
  { num: '01', title: 'User Input', desc: 'Type a message, slash command, or file reference. Project context auto-gathered.' },
  { num: '02', title: 'Tool Selection', desc: 'tools/router.py dynamically selects tools by keyword + environment.' },
  { num: '03', title: 'API + Stream', desc: 'Messages sent to your provider. Response streams inline with thinking panels.' },
  { num: '04', title: 'Parallel Dispatch', desc: 'Tool calls dispatched via ThreadPoolExecutor — up to 64 concurrent workers.' },
  { num: '05', title: 'Loop', desc: 'Loop continues until end_turn. Every turn saved to local SQLite for review + cost.' },
]

export const PACKAGES = [
  { icon: Command,  path: 'lumo/cli.py',       desc: 'CLI entry · routes TUI or legacy REPL' },
  { icon: Layout,   path: 'lumo/tui/',         desc: 'Textual app, palette, pickers' },
  { icon: Wrench,   path: 'lumo/tools/',       desc: 'Tool impls + router + schemas' },
  { icon: Workflow, path: 'lumo/repl/',        desc: 'Stream handling + rendering' },
  { icon: Database, path: 'lumo/storage/',     desc: 'SQLite sessions, memory, skills' },
  { icon: Lock,     path: 'lumo/auth/',        desc: 'Multi-provider auth + clients' },
  { icon: Cpu,      path: 'lumo/mcp/',         desc: 'MCP server lifecycle' },
  { icon: Settings, path: 'lumo/constants/',   desc: 'Paths, models, providers' },
]

export const PROVIDERS = [
  {
    id: 'lumo-free',
    name: 'lumo://free',
    tag: 'no key required',
    price: '$0',
    period: '/forever',
    desc: 'Built-in free tier via OpenCode Zen. Start immediately, zero setup.',
    cta: 'use built-in',
    accent: 'phosphor',
    features: [
      'DeepSeek V4 Flash Free',
      'All 50+ tools included',
      'TUI + legacy REPL',
      'Persistent memory',
      'Community support',
    ],
  },
  {
    id: 'anthropic',
    name: 'anthropic://',
    tag: 'bring your own key',
    price: 'API',
    period: ' / pay-per-token',
    desc: 'API key or OAuth. Access Claude Sonnet 4.6, Opus 4.8, Haiku 4.5.',
    cta: 'configure',
    accent: 'plasma',
    popular: true,
    features: [
      'Claude Sonnet 4.6 / Opus 4.8 / Haiku 4.5',
      'OAuth or API key auth',
      'Streaming responses',
      'Extended context windows',
      'Pay-per-token pricing',
    ],
  },
  {
    id: 'openrouter',
    name: 'openrouter://',
    tag: 'free tier available',
    price: '$0',
    period: ' + usage',
    desc: '10+ free models through a single API. No monthly commitment.',
    cta: 'add key',
    accent: 'magenta',
    features: [
      'GPT-OSS 120B, Qwen3 Coder, Llama 3.3',
      'All :free models at $0',
      'No monthly commitment',
      'Model fallback support',
      'Pay-per-token for paid models',
    ],
  },
]

export const FAQS = [
  { q: 'What is Lumo?', a: "Lumo is an AI agent that lives in your project folder. You talk to it, it uses tools — reads/writes files, runs shell commands, searches code, uses git, and browses the web. Built for the command line with a rich TUI on top of Textual." },
  { q: 'Do I need an API key?', a: 'No. Lumo has a built-in free tier that works immediately. For more advanced models (Claude, GPT-4, etc.), bring your own API key from Anthropic, OpenRouter, or OpenCode.' },
  { q: 'Does Lumo work on Linux / WSL?', a: 'Yes. Core agent features (chat, files, shell, git, web) work on any platform with Python 3.10+.' },
  { q: 'Is it secure?', a: 'Lumo runs entirely locally. API keys are stored in your system credential store or a local encrypted file. All tool operations are scoped to your project directory. No telemetry, no cloud dependency — just your terminal and your chosen AI provider.' },
  { q: 'Can I use my own MCP servers?', a: 'Yes. Full MCP support. Configure servers in your config directory or per-project .lumo/mcp.json. Any MCP-compatible tool becomes available to the agent.' },
  { q: 'How do I switch models or providers?', a: 'Use /model in the TUI to open the model picker. Switch between providers (Anthropic, OpenRouter, OpenCode Go/Zen, OpenAI Codex, Kimchi, Free) and specific models. Set LUMO_PROVIDER env var to pin a provider.' },
  { q: 'How is this different from Claude Code?', a: 'Lumo is provider-agnostic — it works with Anthropic, OpenRouter, and others. Rich Textual TUI, persistent memory, cost tracking, system integration. Fully open source, designed as a general-purpose terminal AI agent.' },
]

export const HERO_BOOT_LINES = [
  { kind: 'sys',    text: 'lumo · v0.2.0 · cold boot ' },
  { kind: 'ok',     text: 'init · loaded 53 tools · 7 providers' },
  { kind: 'ok',     text: 'auth · lumo://free · deepseek-v4-flash-free · ready' },
  { kind: 'ok',     text: 'mcp · 3 servers attached · 12 resources' },
  { kind: 'info',   text: 'session · ./project · git: main · 0 uncommitted' },
  { kind: 'prompt', text: 'how can i help?' },
]

export const HERO_ROTATE = ['edit.', 'search.', 'ship.', 'refactor.', 'debug.', 'explain.', 'control.']

export const INSTALL_CMD_UNIX = 'curl -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash'
export const INSTALL_CMD_WIN = 'iwr -Uri https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1 | iex'
export const INSTALL_CMD_WIN_CURL = 'curl.exe -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash'

/** Default install command (Unix) — used by the command palette copy action */
export const INSTALL_CMD = INSTALL_CMD_UNIX

export const INSTALL_STEPS = [
  { num: '01', title: 'open a terminal', desc: 'requires Python 3.10+ (Windows, macOS, or Linux).' },
  { num: '02', title: 'run the installer', desc: 'creates a venv, installs deps, and registers the `lumo` command.' },
  { num: '03', title: 'run `lumo` anywhere', desc: 'cd into any project. first launch prompts auth or uses the free tier.' },
]

export const INSTALL_STEPS_WIN = [
  { num: '01', title: 'open PowerShell', desc: 'requires Python 3.10+ installed and on PATH.' },
  { num: '02', title: 'run the installer', desc: 'downloads and runs the PowerShell install script.' },
  { num: '03', title: 'run `lumo` anywhere', desc: 'cd into any project. first launch prompts auth or uses the free tier.' },
]
