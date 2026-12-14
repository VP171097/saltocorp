# Branch protection rules
Import both files in GitHub: Settings > Rules > Rulesets > New ruleset > Import a ruleset.

- `qa.json`: changes go through a pull request; "Basic checks" must pass; no force pushes or deletion.
- `main.json`: pull request required; "Basic checks", "Detailed checks", "Dependency review" and "Source branch must be qa" must pass; no force pushes or deletion.

`main` needs 1 approval from a collaborator other than the person who opened the pull request (GitHub does not count your own approval), and the approval must come after the last push. `qa` needs no approval. The repo needs at least one other collaborator with write access, otherwise nothing can be merged into main.
