# Branch protection rules
Import both files in GitHub: Settings > Rules > Rulesets > New ruleset > Import a ruleset.

- `qa.json`: changes go through a pull request; "Basic checks" must pass; no force pushes or deletion.
- `main.json`: pull request required; "Basic checks", "Detailed checks", "Dependency review" and "Source branch must be qa" must pass; no force pushes or deletion.

Required approvals are 0 because there is a single maintainer (GitHub does not let you approve your own pull request). Raise it when more people join.
