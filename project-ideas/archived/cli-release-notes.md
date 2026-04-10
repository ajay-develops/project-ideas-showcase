# CLI that turns commits into friend-ready release notes

A command-line tool that reads your git history between two tags, groups changes by scope (feat / fix / chore), and prints Markdown you can paste into a changelog for friends or early users.

## Why it’s interesting

- **Zero ceremony** — one command after you tag a release.
- **Consistent tone** — templates for “what changed” vs “why it matters”.
- **Works with monorepos** — optional path filters per package.

## Stretch ideas

- Hook into GitHub releases API.
- Suggest semver bumps from commit types.
