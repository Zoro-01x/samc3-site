# Vendored design skills — attribution

Vendored 2026-12-24 into `samc3-site` (branch `design/psychology-upgrade`).
All sources MIT-licensed; each skill directory contains its upstream `LICENSE`.
Forks live under `github.com/Zoro-01x/<repo>` for easy upstream sync.

| Directory | Upstream | Upstream HEAD | Contents |
|---|---|---|---|
| `ux-psychology/` | Nuclear-Marmalade/ux-psychology-skill | `1cfe00d` (2026-04-01) | SKILL.md, knowledge/, patterns/, examples/ (frontmatter `name` added locally for OpenCode discovery) |
| `design-psychology/` | Fh-Ndiritu/design-psychology-skill | `c02eec7` (2026-06-29) | SKILL.md, checklists/, references/ |
| `laws-of-ux/` | keysjoao/laws-of-ux-skills | `66f5e56` (2026-05-08) | SKILL.md + references/ |
| `laws-of-ux-checklist/` | keysjoao/laws-of-ux-skills | `66f5e56` | SKILL.md |
| `laws-of-ux-review/` | keysjoao/laws-of-ux-skills | `66f5e56` | SKILL.md |
| `design-taste-frontend/` | Leonxlnx/taste-skill | `bada7b7` (2026-12-17) | `skills/taste-skill/**` Markdown only — upstream `assets/` (images/fonts, ~190MB), `scripts/`, `tools/`, `examples/` intentionally omitted; Claude `hooks:` frontmatter is inert outside Claude Code. Directory renamed from `taste-skill` to match upstream skill `name: design-taste-frontend`. |
| `taste-copywriting/` | Leonxlnx/taste-skill | `bada7b7` | `skills/taste-copywriting/**` Markdown only |

Also forked (reference, not vendored): `bergside/awesome-design-skills`.

## DESIGN.md

`DESIGN.md` at repo root is adapted from `VoltAgent/awesome-design-md`
(`design-md/anthropic/DESIGN.md`, upstream HEAD `990a5dc` 2026-12-21, MIT).
Palette/accent tokens are mapped to this site's existing warm-light tokens in
`src/app/globals.css` — see the header comment in `DESIGN.md`. Where the two
conflict, `globals.css` wins.
