# CLAUDE.md - AI Agent Configuration for AMINS Portfolio

## Project Overview

This is the **AMINS** portfolio project. Claude Code agents working in this repository must follow the guidelines below.

## Required Skills & Plugins

This project leverages three external skill frameworks plus three Google AI tools to maximize development velocity, quality, and content generation:

### 1. GStack (by Garry Tan)
- **Source:** https://github.com/garrytan/gstack
- **Install:**
  ```bash
  git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup
  ```
- **Requirements:** Claude Code, Git, Bun v1.0+, Node.js (Windows)
- **Key skills used:** `/office-hours`, `/plan-ceo-review`, `/plan-eng-review`, `/design-consultation`, `/review`, `/qa`, `/cso`, `/ship`
- **Purpose:** 23 specialized AI tools that structure work into sprints (Think > Plan > Build > Review > Test > Ship > Reflect)

### 2. Superpowers (by obra)
- **Source:** https://github.com/obra/superpowers
- **Install:**
  ```
  /plugin install superpowers@claude-plugins-official
  ```
- **Key skills used:** RED-GREEN-REFACTOR TDD cycles, systematic debugging, design brainstorming, code review workflows, git worktree management
- **Purpose:** Composable skills framework enforcing test-driven development and structured workflows across 7 phases (Brainstorm > Worktrees > Plan > Execute > TDD > Review > Complete)

### 3. GSD - Get Shit Done
- **Source:** https://github.com/gsd-build/get-shit-done
- **Install:**
  ```bash
  npx get-shit-done-cc@latest
  ```
- **Key skills used:** `/gsd-new-project`, `/gsd-discuss-phase`, `/gsd-plan-phase`, `/gsd-execute-phase`, `/gsd-verify-work`, `/gsd-ship`, `/gsd-quick`
- **Purpose:** Spec-driven development with XML-structured task plans, wave-based parallel execution, and fresh context windows per task to combat context rot

### 4. Google NotebookLM
- **URL:** https://notebooklm.google.com
- **Purpose:** AI-powered research assistant for synthesizing project documentation, generating Audio/Video Overviews, and creating study materials from source documents
- **Supported sources:** PDFs, Google Docs, Google Slides, websites, YouTube videos
- **Key features used:**
  - **Audio Overviews** - Generate podcast-style discussions from project docs for stakeholder briefings
  - **Video Overviews** - Create visual slide-style summaries with AI narration
  - **Interactive Q&A** - Upload project specs and query them conversationally
  - **Content generation** - Slides, flashcards, diagrams, infographics from sources
- **Tier:** NotebookLM Plus (via Google One AI Premium) for higher limits and collaboration

### 5. Google Stitch
- **URL:** https://stitch.withgoogle.com
- **Purpose:** AI-powered design tool for generating and iterating on visual assets, UI mockups, and design compositions
- **Key features used:**
  - Generate portfolio visual assets and design concepts
  - Iterate on UI layouts and component designs
  - Create marketing and presentation graphics
  - Rapid prototyping of visual ideas before implementation
- **Integration:** Use Stitch outputs as design references for `/design-consultation` and `/design-html` workflows

### 6. Google Gems (Gemini Custom Chatbots)
- **URL:** https://gemini.google.com/gems
- **Purpose:** Create custom AI chatbots with specialized personas and instructions for repeatable project tasks
- **Key features used:**
  - **Portfolio Reviewer Gem** - Custom chatbot trained on portfolio best practices for design critique
  - **Content Writer Gem** - Specialized for generating portfolio copy, case studies, and project descriptions
  - **Client Communication Gem** - Tailored responses for client-facing communications
  - **Code Reviewer Gem** - Secondary review perspective alongside Claude's `/review`
- **Integration:** Gems provide complementary AI perspectives outside the Claude Code ecosystem

## Development Standards

### Workflow
1. **Research first** - Upload relevant docs to NotebookLM for synthesis before starting
2. **Plan first** - Use `/office-hours` (gstack) or `/gsd-discuss-phase` (GSD) before writing code
3. **Design with Stitch** - Generate visual concepts in Stitch before implementing UI
4. **Test-driven** - Follow RED-GREEN-REFACTOR cycles (Superpowers)
5. **Review before merge** - Use `/review` (gstack), Superpowers code review, and Gems for secondary perspectives
6. **Security audit** - Run `/cso` before shipping any release
7. **Ship systematically** - Use `/ship` (gstack) or `/gsd-ship` (GSD)
8. **Document with NotebookLM** - Generate Audio/Video Overviews for release communications

### Code Quality
- All features must have test coverage
- Follow atomic commits (one logical change per commit)
- No code ships without passing QA (`/qa` or `/gsd-verify-work`)
- Security: OWASP Top 10 compliance checked via `/cso`

### Architecture
- Keep components modular and composable
- Minimize external dependencies
- Prefer simplicity over cleverness
- Document non-obvious decisions in commit messages

## Agent Behavior Rules

- Read existing code before modifying it
- Never introduce security vulnerabilities (XSS, SQL injection, etc.)
- Do not add features beyond what was requested
- Use structured skill workflows rather than ad-hoc approaches
- When stuck, investigate root cause before switching approaches
- Confirm destructive operations with the user before proceeding



