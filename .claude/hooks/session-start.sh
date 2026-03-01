#!/bin/bash
set -euo pipefail

# Only run in remote Claude Code on the web sessions
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# Install dependencies based on what's present in the project

# Node.js / npm
if [ -f "$CLAUDE_PROJECT_DIR/package.json" ]; then
  echo "Installing Node.js dependencies..."
  cd "$CLAUDE_PROJECT_DIR"
  npm install
fi

# Python / pip
if [ -f "$CLAUDE_PROJECT_DIR/requirements.txt" ]; then
  echo "Installing Python dependencies (pip)..."
  pip install -r "$CLAUDE_PROJECT_DIR/requirements.txt"
fi

# Python / Poetry
if [ -f "$CLAUDE_PROJECT_DIR/pyproject.toml" ]; then
  echo "Installing Python dependencies (poetry)..."
  cd "$CLAUDE_PROJECT_DIR"
  poetry install --no-interaction
fi

echo "Session start hook complete."
