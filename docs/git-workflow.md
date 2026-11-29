
# `docs/git-workflow.md`

````markdown
# Git and GitHub Workflow

## Purpose

This project uses Git for version control and GitHub for collaboration and Pull Request reviews.

The workflow is designed to:

- Keep `main` stable
- Separate tasks into branches
- Maintain atomic commits
- Review changes before integration
- Preserve a readable project history

## Main branch

The `main` branch represents the stable version of the project.

New development should not be performed directly on `main`.

## Branch naming

Use a prefix that describes the type of work.

| Prefix | Purpose |
|---|---|
| `feature/` | New functionality |
| `fix/` | Bug correction |
| `refactor/` | Internal restructuring |
| `docs/` | Documentation |
| `chore/` | Configuration and maintenance |

Examples:

```text
feature/frontend-layout
feature/sightings-search
fix/mobile-navigation
docs/backend-setup