# GitHub MCP Note

GitHub MCP is not required to create this funnel.

Needed only if you want Codex to:

- create repository
- push files
- configure issues/releases
- open pull requests

For now, this is a local static site ready to commit.

If you want remote setup, install/configure GitHub auth or use GitHub CLI:

```powershell
gh auth login
gh repo create bandana-business-funnel --public --source . --remote origin --push
```
