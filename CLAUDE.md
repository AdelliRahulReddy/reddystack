# ReddyStack

@AGENTS.md

## Working efficiently

- Follow the shared efficiency rules in AGENTS.md. Read known files directly and reuse unchanged context. For testing guidance, open [docs/TESTING.md](docs/TESTING.md) directly.
- Use scoped Git status and diffs for changes, including a direct read of relevant untracked files. Use targeted `rg` searches for unknown code. Skip dependency, build and cache directories during discovery.
- Batch related reads and run independent checks concurrently when safe. Avoid repeating commands that already answered the question.
- Test the affected behaviour first. Reuse verified results for unchanged inputs and investigate failures with focused checks. Run the full release checks once on the finished candidate before push or deployment.
- Give Codex the changes, tested revision and local edits, preview identity, commands, counts, timings, retries and gaps so review can focus on remaining risks.
