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

Run the one command for your OS. It installs `coacher` to your personal
skills folder (`~/.claude/skills/coacher`), available in every project.

**macOS / Linux:**

```bash
mkdir -p ~/.claude/skills/coacher && curl -fsSL -o ~/.claude/skills/coacher/SKILL.md https://raw.githubusercontent.com/SuprajyotsnaDasari-lab/coacher/main/coacher/SKILL.md
```

**Windows (PowerShell):**

```powershell
New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.claude\skills\coacher" | Out-Null; Invoke-WebRequest -Uri "https://raw.githubusercontent.com/SuprajyotsnaDasari-lab/coacher/main/coacher/SKILL.md" -OutFile "$env:USERPROFILE\.claude\skills\coacher\SKILL.md"
```

Restart Claude Code and the skill activates automatically on coding requests.

> Want it scoped to just one project instead? Run the same command with
> `.claude/skills/coacher` (macOS/Linux) or `.claude\skills\coacher`
> (Windows) in place of the personal-scope path.

### claude.ai

Upload the skill directly from the Skills settings page, either:

- the `coacher/SKILL.md` file on its own, or
- a zip of the `coacher/` folder (`coacher/coacher` in this repo — the
  folder containing `SKILL.md`).

## License

MIT — see [LICENSE](LICENSE).
