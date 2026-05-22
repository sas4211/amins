# Plugins & Requirements - AMINS Portfolio

## System Prerequisites

| Requirement | Version | Purpose |
|-------------|---------|---------|
| Claude Code | Latest | Primary AI coding agent |
| Git | 2.x+ | Version control, worktrees |
| Node.js | 18+ | Runtime (required on Windows) |
| Bun | 1.0+ | GStack runtime |
| npm/npx | Latest | GSD installation |
| Google Account | - | NotebookLM, Stitch, Gems access |
| Google One AI Premium | - | NotebookLM Plus + Gems (optional) |

---

## Plugin 1: GStack

**Repository:** https://github.com/garrytan/gstack
**License:** MIT
**Author:** Garry Tan

### Installation

```bash
git clone --single-branch --depth 1 \
  https://github.com/garrytan/gstack.git \
  ~/.claude/skills/gstack && \
cd ~/.claude/skills/gstack && ./setup
```

### Team Mode (shared across contributors)

```bash
cd ~/.claude/skills/gstack && ./setup --team
cd <your-repo>
~/.claude/skills/gstack/bin/gstack-team-init required
git add .claude/ CLAUDE.md && git commit -m "require gstack for AI-assisted work"
```

### Update

```bash
/gstack-upgrade
```

### Uninstall

```bash
~/.claude/skills/gstack/bin/gstack-uninstall
```

### What It Provides
- 23 specialized slash command skills
- Sprint-based workflow architecture
- Multi-agent support (8 AI coding agents)
- GStack Browser with headed Chromium
- Parallel sprint conductor (10-15 sessions)
- Safety guardrails (`/careful`, `/freeze`, `/guard`)

### Dependencies
- Bun v1.0+ (runtime)
- Node.js (Windows only)
- Git (cloning and worktrees)

---

## Plugin 2: Superpowers

**Repository:** https://github.com/obra/superpowers
**License:** MIT
**Author:** obra (Jesse Vincent)

### Installation

**Claude Code (Official):**
```
/plugin install superpowers@claude-plugins-official
```

**Alternative (Custom Marketplace):**
- Register marketplace first, then install
- Cursor: `/add-plugin superpowers`
- Gemini CLI: `gemini extensions install https://github.com/obra/superpowers`

### Update

```
/plugin update superpowers
```

### What It Provides
- 7-phase structured development workflow
- Test-driven development (RED-GREEN-REFACTOR) enforcement
- Systematic debugging with 4-phase root-cause analysis
- Design brainstorming via Socratic questioning
- Detailed implementation planning (micro-tasks)
- Batch and parallel subagent coordination
- Code review workflows
- Git worktree management
- Branch completion decision trees
- Skill creation framework

### Dependencies
- Claude Code (or compatible agent: Cursor, Codex, OpenCode, Copilot, Gemini CLI)

---

## Plugin 3: GSD (Get Shit Done)

**Repository:** https://github.com/gsd-build/get-shit-done
**License:** MIT

### Installation

```bash
npx get-shit-done-cc@latest
```

Supports interactive or non-interactive installation for:
Claude Code, OpenCode, Gemini, Kilo, Codex, Copilot, Cursor, Windsurf, Antigravity, Augment, Trae, Cline

### Configuration

```
/gsd-settings
```

Options:
- Workflow discuss mode (questions vs. assumptions)
- Model selection and aliases
- Permission allowlists for automation
- Context size preferences

### What It Provides
- Spec-driven development system
- XML-structured atomic task plans
- Wave-based parallel execution with dependency respect
- Fresh 200k-token context windows per task
- Schema drift detection
- Security verification
- State tracking (PROJECT.md, REQUIREMENTS.md, ROADMAP.md, STATE.md)
- Multi-agent orchestration (Questioner, Researcher, Planner, Executor, Debugger)

### Dependencies
- npm/npx (installation)
- Claude Code or compatible agent

---

## Google AI Tool 4: NotebookLM

**URL:** https://notebooklm.google.com
**License:** Proprietary (Google)
**Tier:** Free / NotebookLM Plus (Google One AI Premium)

### Setup

1. Visit https://notebooklm.google.com
2. Sign in with Google account
3. Create a new notebook for the project
4. Upload project sources (docs, PDFs, slides, websites, YouTube links)

### What It Provides
- AI-powered research assistant (runs on Gemini 3)
- Audio Overviews: podcast-style discussions from uploaded docs
- Interactive Audio Overviews: join the conversation and ask questions
- Video Overviews: visual slide-style summaries with AI narration
- Content generation: slides, flashcards, diagrams, charts, infographics
- Image generation from source material
- Supports 80+ languages for audio/video
- Collaborative notebooks (Plus tier)

### Dependencies
- Google account
- Google One AI Premium (for Plus features: higher limits, longer docs, collaboration)

---

## Google AI Tool 5: Stitch

**URL:** https://stitch.withgoogle.com
**License:** Proprietary (Google Labs)

### Setup

1. Visit https://stitch.withgoogle.com
2. Sign in with Google account
3. Start creating designs with AI prompts

### What It Provides
- AI-powered design generation
- UI mockup and layout creation
- Visual asset generation for portfolios
- Design iteration and composition
- Integration with Google Docs Picker for file import
- Rapid visual prototyping

### Dependencies
- Google account
- Modern web browser

---

## Google AI Tool 6: Gems (Gemini Custom Chatbots)

**URL:** https://gemini.google.com/gems
**License:** Proprietary (Google)
**Tier:** Gemini Advanced (Google One AI Premium)

### Setup

1. Visit https://gemini.google.com
2. Navigate to Gems section
3. Create custom Gems with specialized instructions:
   - **Portfolio Reviewer**: "You are a portfolio design critic. Review designs for visual hierarchy, typography, layout, and user experience."
   - **Content Writer**: "You are a portfolio copywriter. Write concise, compelling project descriptions, case studies, and about sections."
   - **Client Communication**: "You are a professional client liaison. Draft emails, proposals, and project updates."
   - **Code Reviewer**: "You are a senior frontend engineer. Review code for accessibility, performance, and best practices."

### What It Provides
- Custom AI chatbots with persistent instructions
- Specialized personas for repeatable tasks
- Complementary AI perspectives outside Claude ecosystem
- Quick access to domain-specific guidance

### Dependencies
- Google account
- Gemini Advanced subscription (Google One AI Premium)

---

## Compatibility Matrix

| Feature | GStack | Superpowers | GSD | NotebookLM | Stitch | Gems |
|---------|--------|-------------|-----|------------|--------|------|
| Claude Code | Yes | Yes | Yes | - | - | - |
| Cursor | Yes | Yes | Yes | - | - | - |
| OpenCode | Yes | Yes | Yes | - | - | - |
| Codex CLI | Yes | Yes | Yes | - | - | - |
| Gemini CLI | No | Yes | Yes | - | - | - |
| Copilot CLI | No | Yes | Yes | - | - | - |
| Windsurf | No | No | Yes | - | - | - |
| Web-based | No | No | No | Yes | Yes | Yes |
| Team/Shared Mode | Yes | No | No | Plus tier | No | No |
| Auto-Updates | Hourly | On demand | On demand | Always | Always | Always |
| Free Tier | Yes | Yes | Yes | Yes | Yes | No |
| Requires Google One AI Premium | No | No | No | For Plus | No | Yes |

---

## Post-Installation Verification

After installing all plugins, verify by running:

1. **GStack:** Type `/office-hours` - should start product interrogation
2. **Superpowers:** Ask for design help - should invoke brainstorming skill automatically
3. **GSD:** Type `/gsd-new-project` - should start project vision capture
4. **NotebookLM:** Create a notebook and upload a test document - should generate summaries
5. **Stitch:** Visit stitch.withgoogle.com and generate a test design
6. **Gems:** Create a test Gem with custom instructions - should respond in character

---

## Recommended Launch Configuration

For maximum automation with GSD:
```bash
claude --dangerously-skip-permissions
```

> **Warning:** Only use `--dangerously-skip-permissions` in trusted environments. It removes all confirmation prompts for file operations, shell commands, and network access.



