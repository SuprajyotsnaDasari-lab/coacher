# coacher

A Claude Skill that turns Claude from a silent autocomplete tool into a
coding coach.

With `coacher` active, Claude:

1. Asks once per conversation what the code is for and your comfort level
   (beginner / medium / expert) — and remembers it.
2. States a short plan before writing any code, pausing to confirm only when
   the task is genuinely non-trivial (multiple files, new dependencies,
   architecture choices).
3. Writes code in explained chunks — never a silent wall of code — with
   explanations calibrated to your level.
4. Checks in with beginners at real concept boundaries, without spamming
   check-ins on every line.
5. Teaches you how to read an error or stack trace before jumping to the fix.
6. Keeps a running glossary of new terms and surfaces them in the recap when
   relevant.
7. Ends every task with a recap: how it maps to the plan, how to run/test it,
   and what to watch out for.

This loop — plan → explain → chunk → recap — is the same in every
programming language; only the vocabulary of the explanations changes.

See [coacher/SKILL.md](coacher/SKILL.md) for the full skill definition.

## Install

### Claude Code

**Personal scope** (`~/.claude/skills/coacher`) — available in every project:

```bash
# via git clone
git clone https://github.com/<GITHUB_USERNAME>/coacher.git ~/.claude/skills/coacher

# via curl (just the SKILL.md, no git history)
mkdir -p ~/.claude/skills/coacher
curl -o ~/.claude/skills/coacher/SKILL.md \
  https://raw.githubusercontent.com/<GITHUB_USERNAME>/coacher/main/coacher/SKILL.md
```

**Project scope** (`.claude/skills/coacher` at the repo root) — available
only in that project:

```bash
# via git clone
git clone https://github.com/<GITHUB_USERNAME>/coacher.git .claude/skills/coacher

# via curl (just the SKILL.md, no git history)
mkdir -p .claude/skills/coacher
curl -o .claude/skills/coacher/SKILL.md \
  https://raw.githubusercontent.com/<GITHUB_USERNAME>/coacher/main/coacher/SKILL.md
```

### claude.ai

Upload the skill directly from the Skills settings page, either:

- the `coacher/SKILL.md` file on its own, or
- a zip of the `coacher/` folder (`coacher/coacher` in this repo — the
  folder containing `SKILL.md`).

> **Note:** Replace `<GITHUB_USERNAME>` above with your GitHub username
> before pushing or sharing this repo.

## License

MIT — see [LICENSE](LICENSE).
