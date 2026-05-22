# Skills Reference - AMINS Portfolio

## Overview

This project uses three skill frameworks plus three Google AI tools, providing 40+ specialized commands and AI-powered content/design capabilities. Below is a consolidated reference organized by workflow phase.

---

## Phase 1: Discovery & Planning

| Skill | Source | Description |
|-------|--------|-------------|
| `/office-hours` | GStack | Product interrogation with forcing questions to refine concepts |
| `/gsd-new-project` | GSD | Captures project vision through guided questioning and roadmap creation |
| `/gsd-discuss-phase` | GSD | Surfaces implementation gray areas before planning |
| Brainstorming | Superpowers | Socratic questioning to explore design alternatives |
| NotebookLM Research | Google | Upload project docs and synthesize insights before planning |
| Gems Q&A | Google | Query custom chatbots for domain-specific guidance |

## Phase 2: Architecture & Design

| Skill | Source | Description |
|-------|--------|-------------|
| `/plan-ceo-review` | GStack | Strategic scope challenge (4 modes) |
| `/plan-eng-review` | GStack | Architecture lockdown with diagrams |
| `/plan-design-review` | GStack | Design audit with 0-10 ratings |
| `/plan-devex-review` | GStack | Developer experience audit (20-45 questions) |
| `/autoplan` | GStack | Fully reviewed plan in one command |
| `/design-consultation` | GStack | Complete design system from scratch |
| `/design-shotgun` | GStack | Multiple AI design variants with comparison |
| `/design-html` | GStack | Production HTML output |
| `/gsd-plan-phase` | GSD | Creates atomic task plans with XML structure |
| Planning | Superpowers | Decomposes work into micro-tasks (2-5 min each) |
| Stitch Design | Google | AI-generated visual concepts, UI mockups, and design compositions |
| Stitch Prototyping | Google | Rapid visual prototyping before implementation |

## Phase 3: Development & Execution

| Skill | Source | Description |
|-------|--------|-------------|
| `/develop` | GStack | Implement features with test coverage |
| `/gsd-execute-phase` | GSD | Parallel wave execution with fresh context per task |
| `/gsd-quick` | GSD | Fast-track for ad-hoc tasks |
| Execution | Superpowers | Subagent dispatch with dual-stage review |
| TDD Cycles | Superpowers | RED-GREEN-REFACTOR with anti-pattern detection |
| Git Worktrees | Superpowers | Isolated development environments per branch |

## Phase 4: Review & Quality

| Skill | Source | Description |
|-------|--------|-------------|
| `/review` | GStack | Staff engineer-level code review |
| `/qa` | GStack | Real browser testing with bug fixes |
| `/qa-only` | GStack | Bug reporting without code changes |
| `/benchmark` | GStack | Performance baseline and Core Web Vitals |
| `/investigate` | GStack | Systematic root-cause debugging |
| `/gsd-verify-work` | GSD | User-driven testing with automated root-cause diagnosis |
| Code Review | Superpowers | Plan compliance + code quality evaluation |
| Debugging | Superpowers | 4-phase systematic root-cause analysis |
| Gems Code Review | Google | Secondary AI review perspective via custom Gemini chatbot |

## Phase 5: Security & Documentation

| Skill | Source | Description |
|-------|--------|-------------|
| `/cso` | GStack | OWASP Top 10 + STRIDE threat modeling |
| `/document-release` | GStack | Auto-update all project documentation |
| `/codex` | GStack | Independent cross-model review (OpenAI Codex) |
| NotebookLM Audio Overview | Google | Generate podcast-style briefings from project docs |
| NotebookLM Video Overview | Google | Create visual slide summaries with AI narration |
| NotebookLM Content Gen | Google | Produce slides, flashcards, diagrams, infographics |
| Gems Content Writer | Google | Generate portfolio copy, case studies, project descriptions |

## Phase 6: Ship & Deploy

| Skill | Source | Description |
|-------|--------|-------------|
| `/ship` | GStack | Tests, coverage audit, PR creation |
| `/land-and-deploy` | GStack | Merge, deploy, verify production |
| `/gsd-ship` | GSD | Create pull requests from verified work |
| Branch Completion | Superpowers | Test confirmation, merge/PR options, cleanup |

## Phase 7: Reflect & Improve

| Skill | Source | Description |
|-------|--------|-------------|
| `/retro` | GStack | Weekly engineering retrospective with breakdown |
| `/canary` | GStack | Post-deploy monitoring for errors and regressions |
| `/learn` | GStack | Manage cross-session project learnings |

---

## Utility Skills

| Skill | Source | Description |
|-------|--------|-------------|
| `/browse` | GStack | Real Chromium browser with ~100ms commands |
| `/setup-browser-cookies` | GStack | Import cookies from Chrome/Arc/Brave/Edge |
| `/careful` | GStack | Warnings before destructive commands |
| `/freeze` | GStack | Lock edits to one directory |
| `/guard` | GStack | Combined safety guardrails |
| `/gsd-settings` | GSD | Configure workflow, models, permissions |
| `/gsd-map-codebase` | GSD | Index existing codebase for GSD workflows |
| Writing Skills | Superpowers | Create new custom skills following established patterns |

---

## Recommended Workflow Combinations

### Full Feature Sprint
```
/office-hours → /autoplan → /develop → /review → /qa → /cso → /ship
```

### Quick Fix
```
/gsd-quick → /gsd-verify-work → /gsd-ship
```

### Design-First Approach
```
Brainstorming (Superpowers) → /design-consultation → /design-review → TDD Cycles → /ship
```

### Security-Critical Release
```
/plan-eng-review → /develop → /review → /cso → /benchmark → /canary → /land-and-deploy
```

### Content & Portfolio Showcase
```
NotebookLM Research → Stitch Design → /design-html → Gems Content Writer → NotebookLM Audio Overview
```

### Multi-AI Review
```
/review (Claude) → /codex (OpenAI) → Gems Code Review (Gemini) → merge
```



