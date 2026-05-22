# AMINS Portfolio

A portfolio project powered by AI-assisted development using three integrated skill frameworks (**GStack**, **Superpowers**, **GSD**) and three Google AI tools (**NotebookLM**, **Stitch**, **Gems**).

## Quick Start

### 1. Install Prerequisites

- [Claude Code](https://claude.ai/code) (latest)
- [Git](https://git-scm.com/) 2.x+
- [Bun](https://bun.sh/) 1.0+
- [Node.js](https://nodejs.org/) 18+
- Google Account (for NotebookLM, Stitch, Gems)
- Google One AI Premium (optional, for NotebookLM Plus and Gems)

### 2. Install Plugins

```bash
# GStack - 23 specialized AI engineering tools
git clone --single-branch --depth 1 \
  https://github.com/garrytan/gstack.git \
  ~/.claude/skills/gstack && \
cd ~/.claude/skills/gstack && ./setup

# GSD - Spec-driven development system
npx get-shit-done-cc@latest

# Superpowers - TDD & structured workflow skills
# (run inside Claude Code)
/plugin install superpowers@claude-plugins-official
```

**Google AI Tools (web-based, no CLI install needed):**
- [NotebookLM](https://notebooklm.google.com) - Research assistant, Audio/Video Overviews
- [Stitch](https://stitch.withgoogle.com) - AI design generation
- [Gems](https://gemini.google.com/gems) - Custom Gemini chatbots

### 3. Start Building

```bash
# Initialize the project
/gsd-new-project

# Or start with product discovery
/office-hours

# Or jump straight to a quick task
/gsd-quick
```

## What's Included

| File | Purpose |
|------|---------|
| `CLAUDE.md` | AI agent configuration and project rules |
| `skill.md` | Consolidated reference of 40+ available skills |
| `plugins-requirements.md` | Installation, dependencies, and compatibility details |
| `README.md` | This file |

## Development Workflow

```
Research → Discover → Plan → Design → Build → Review → Test → Secure → Ship → Document → Reflect
```

Each phase maps to specific skills and tools:

- **Research:** NotebookLM (upload & synthesize docs), Gems (domain Q&A)
- **Discover:** `/office-hours`, `/gsd-discuss-phase`, Brainstorming
- **Plan:** `/autoplan`, `/gsd-plan-phase`, Superpowers Planning
- **Design:** Stitch (AI visuals), `/design-consultation`, `/design-shotgun`
- **Build:** `/develop`, `/gsd-execute-phase`, TDD Cycles
- **Review:** `/review`, Code Review (Superpowers), Gems Code Review
- **Test:** `/qa`, `/gsd-verify-work`, `/benchmark`
- **Secure:** `/cso` (OWASP Top 10 + STRIDE)
- **Ship:** `/ship`, `/gsd-ship`, `/land-and-deploy`
- **Document:** NotebookLM Audio/Video Overviews, Gems Content Writer
- **Reflect:** `/retro`, `/canary`, `/learn`

## Tool Sources

| Tool | Author | Type | License |
|------|--------|------|---------|
| [GStack](https://github.com/garrytan/gstack) | Garry Tan | CLI Plugin | MIT |
| [Superpowers](https://github.com/obra/superpowers) | Jesse Vincent | CLI Plugin | MIT |
| [GSD](https://github.com/gsd-build/get-shit-done) | GSD Build | CLI Plugin | MIT |
| [NotebookLM](https://notebooklm.google.com) | Google | Web Tool | Proprietary |
| [Stitch](https://stitch.withgoogle.com) | Google Labs | Web Tool | Proprietary |
| [Gems](https://gemini.google.com/gems) | Google | Web Tool | Proprietary |

## License

MIT



