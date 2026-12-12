# SaaS Multi-Tenant Multi-App Identity Platform — Frontend E2E Consistency

English | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [日本語](README.ja.md)

One set of Playwright cases, parameterized over three frontend URLs (react/vue/nextjs) — verifying that interactions, state, and error paths are indistinguishable to the user across the three frontends (ADR-0030).

This repository is the runnable companion project for the case of "(book info TBD)" (TBD) and serves as the **source of truth** for the book's code blocks.

## Quick Start

```bash
# Prerequisites: node + npm (all dependencies go through npmmirror)
npm install --registry=https://registry.npmmirror.com           # Install dependencies
npx --no tsc --noEmit          # L3 types
npx --no playwright test       # L4 e2e parity suite (parameterized over react/vue/nextjs)
```

## Features

Describe the core features point by point (see `docs/functions/function-tree.md`).

## Tech Stack

| Technology | Version |
| :--- | :--- |
| Playwright / TypeScript | ^1.63.0 / ^7.0.2 (pinned in package.json) |

> Dependency versions match `version_lock` in `version-lock.json`; no libraries outside the lock are introduced.

## Companion Books and Chapter Mapping

| Chapter | Topic | Source Files |
| :--- | :--- | :--- |
| (TBD) | | |

## Quick Links

- [CLAUDE.md](CLAUDE.md) — Development conventions and coding standards
- [系统架构.md](docs/ARCHITECTURE.md) — Structure / Boundaries / Data Flow / Decisions
- [功能规格.md](docs/functions/function-tree.md) — Feature names, descriptions, and acceptance criteria
- [Future Development Plan](PLAN.md) — TODOs and iteration roadmap
- [Changelog](CHANGELOG.md) — Version change history
