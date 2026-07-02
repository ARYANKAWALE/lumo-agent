import {
  Brain, Wrench, Eye, Database, Network, Shield,
  Cpu, Zap, Box, GitBranch,
} from 'lucide-react'

export const NAV = [
  { href: '#hero', label: 'home', chord: 'g h' },
  { href: '#capabilities', label: 'agent', chord: 'g c' },
  { href: '#architecture', label: 'loop', chord: 'g a' },
  { href: '#providers', label: 'models', chord: 'g p' },
  { href: '#install', label: 'install', chord: 'g i' },
  { href: '#faq', label: 'faq', chord: 'g f' },
]

export const STATS = [
  { icon: Cpu, value: '53+', label: 'agent tools', accent: 'phosphor' },
  { icon: Network, value: '7', label: 'model providers', accent: 'plasma' },
  { icon: Zap, value: '64x', label: 'parallel execution', accent: 'magenta' },
  { icon: Box, value: '100%', label: 'local · private', accent: 'warn' },
]

/* Six capabilities, framed as agent behaviours — think / act / observe. */
export const CAPABILITIES = [
  { icon: Brain,   title: 'Reasons', desc: 'Plans multi-step work and thinks out loud in collapsible panels.', tag: 'think' },
  { icon: Wrench,  title: 'Acts',    desc: '53+ tools — files, shell, git, web — dispatched in parallel.', tag: 'act' },
  { icon: Eye,     title: 'Observes', desc: 'Reads results, self-corrects, and loops until the job is done.', tag: 'observe' },
  { icon: Database, title: 'Remembers', desc: 'Persistent memory and sessions, stored locally in SQLite.', tag: 'state' },
  { icon: Network, title: 'Connects', desc: 'Any model provider. Any MCP server. One interface.', tag: 'net' },
  { icon: Shield,  title: 'Stays private', desc: 'Runs in your terminal. No daemon, no cloud, no telemetry.', tag: 'core' },
]

/* The agent loop — the heart of the "agentic" story. */
export const AGENT_LOOP = [
  { key: 'prompt',  label: 'PROMPT',  desc: 'You describe the goal in plain language.' },
  { key: 'think',   label: 'THINK',   desc: 'Selects tools and plans the next step.' },
  { key: 'act',     label: 'ACT',     desc: 'Runs tools in parallel — up to 64 at once.' },
  { key: 'observe', label: 'OBSERVE', desc: 'Reads output, adapts, loops until done.' },
]

export const PROVIDERS = [
  {
    id: 'lumo-free',
    name: 'lumo://free',
    tag: 'no key required',
    price: '$0',
    period: '/forever',
    desc: 'Built-in free tier. Start immediately, zero setup.',
    cta: 'use built-in',
    accent: 'phosphor',
    features: ['DeepSeek V4 Flash', 'All 53+ tools', 'Persistent memory'],
  },
  {
    id: 'anthropic',
    name: 'anthropic://',
    tag: 'bring your own key',
    price: 'API',
    period: ' / per-token',
    desc: 'API key or OAuth. Claude Sonnet, Opus, and Haiku.',
    cta: 'configure',
    accent: 'plasma',
    popular: true,
    features: ['Sonnet · Opus · Haiku', 'OAuth or API key', 'Extended context'],
  },
  {
    id: 'openrouter',
    name: 'openrouter://',
    tag: 'free tier available',
    price: '$0',
    period: ' + usage',
    desc: '10+ free models through a single API.',
    cta: 'add key',
    accent: 'magenta',
    features: ['GPT-OSS · Qwen3 · Llama', 'All :free models at $0', 'Model fallback'],
  },
]

export const FAQS = [
  { q: 'What is Lumo?', a: 'An AI agent that lives in your project folder. You give it a goal; it reasons, calls tools — files, shell, git, web — observes the results, and loops until the work is done. All from your terminal.' },
  { q: 'Do I need an API key?', a: 'No. The built-in free tier works immediately. For frontier models (Claude, GPT, etc.) bring your own key from Anthropic, OpenRouter, or OpenCode.' },
  { q: 'Which platforms are supported?', a: 'Windows, macOS, and Linux. One command installs it natively — PowerShell on Windows, curl + bash on macOS/Linux. Requires Python 3.10+.' },
  { q: 'Is it private?', a: 'Yes. Lumo runs entirely locally. Keys live in your OS credential store, tools are scoped to your project, and there is no telemetry or cloud dependency.' },
  { q: 'Can I use my own MCP servers?', a: 'Full MCP support. Configure servers globally or per-project, and any MCP-compatible tool becomes available to the agent.' },
]

/* Hero — an agent task loop instead of a plain boot log. */
export const HERO_BOOT_LINES = [
  { kind: 'prompt', text: 'refactor auth and add tests' },
  { kind: 'think',  text: 'plan · read auth module · locate tests' },
  { kind: 'act',    text: 'edit · auth.py · +42 −18' },
  { kind: 'act',    text: 'shell · pytest -q · 24 passed' },
  { kind: 'ok',     text: 'done · committed · loop end' },
]

export const HERO_ROTATE = ['refactor.', 'debug.', 'ship.', 'explain.', 'test.', 'automate.']

export const INSTALL_CMD_UNIX = 'curl -fsSL https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install | bash'
export const INSTALL_CMD_WIN = 'irm https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1 | iex'

/** Default install command — used by the command palette copy action */
export const INSTALL_CMD = INSTALL_CMD_UNIX

export const INSTALL_STEPS = [
  { num: '01', title: 'open a terminal', desc: 'macOS or Linux with Python 3.10+ and git.' },
  { num: '02', title: 'run the installer', desc: 'creates a venv, installs deps, registers `lumo`.' },
  { num: '03', title: 'run `lumo`', desc: 'cd into any project. free tier works instantly.' },
]

export const INSTALL_STEPS_WIN = [
  { num: '01', title: 'open PowerShell', desc: 'or Windows Terminal, with Python 3.10+ and git.' },
  { num: '02', title: 'run the installer', desc: 'installs under your profile — no admin needed.' },
  { num: '03', title: 'run `lumo`', desc: 'open a new terminal, cd anywhere, and go.' },
]
