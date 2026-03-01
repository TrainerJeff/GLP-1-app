# GLP-1 App — Claude Code Guide

This file provides guidance to Claude Code when working in this repository.

## Project Overview

**GLP-1 App** is an application focused on GLP-1 receptor agonist medication tracking and support (e.g., Ozempic, Wegovy, Mounjaro). It helps users track dosing schedules, side effects, weight progress, and wellness goals.

## Development Setup

### Prerequisites

Install dependencies before running any commands:

```bash
# Node.js projects
npm install

# Python projects
pip install -r requirements.txt
# or
poetry install
```

### Running the App

```bash
# Development server (update with actual command once stack is defined)
npm run dev
# or
python main.py
```

## Common Commands

| Task | Command |
|------|---------|
| Install deps | `npm install` |
| Run dev server | `npm run dev` |
| Run tests | `npm test` |
| Run linter | `npm run lint` |
| Build | `npm run build` |

> Update this table once the tech stack and scripts are finalized.

## Architecture

> Document the key directories and modules here as the project grows.

```
GLP-1-app/
├── .claude/
│   ├── hooks/
│   │   └── session-start.sh   # Auto-installs deps in web sessions
│   └── settings.json          # Claude Code hook configuration
├── CLAUDE.md                  # This file
└── ...                        # Source files (to be added)
```

## Code Style & Conventions

- Keep functions small and focused on a single responsibility.
- Prefer explicit variable names over short abbreviations.
- Write tests alongside new features.
- Follow the existing file and folder structure.

## Testing

Run the full test suite before opening a pull request:

```bash
npm test
# or
pytest
```

## Branch Strategy

- **`main`** — stable, production-ready code
- **`claude/*`** — branches created by Claude Code for automated changes
- Feature branches should be prefixed with the relevant area (e.g., `feat/dosing-tracker`)

## Session Start Hook

A `SessionStart` hook is configured in `.claude/settings.json`. It runs automatically when a Claude Code on the web session starts and installs any project dependencies so tests and linters are available immediately.

The hook script lives at `.claude/hooks/session-start.sh`. Update it as the project's dependency management evolves.
