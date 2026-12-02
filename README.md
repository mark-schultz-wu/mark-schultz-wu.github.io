# mark.schultz-wu.com

Personal site — lattice & FHE cryptography and assorted TCS. Built with
[Zola](https://www.getzola.org/) (Rust static site generator), with
author-written Rust → WebAssembly interactive demos.

## Layout

```
content/         Posts and pages (Markdown; math in inline_math/display_math shortcodes).
templates/       Tera templates + shortcodes/ (inline_math, display_math, aside, warning, figure, demo).
sass/            Styles (compiled by Zola).
static/          Verbatim assets (files/, images/).
demos/           Rust→wasm crates, one per interactive demo. (see demos/README.md)
scripts/         check_math.py (lint: no raw $..$ outside math shortcodes);
                 check_katex.js (render every equation with the site's KaTeX: just check-katex).
notes/           Post ideas and planning (not built; Zola reads only content/).
config.toml      Zola config.
justfile         Task runner.
.github/workflows/deploy.yml   Build + publish to GitHub Pages on push to master.
```

## Math authoring

Zola's Markdown engine (pulldown-cmark) mangles `_`/`*` inside `$math$` as
emphasis and (with `smart_punctuation`) rewrites `'`/`"` into curly forms that
break KaTeX (a curly prime loses its glyph). So math is **not** written as raw
`$..$`; it goes inside the `{% inline_math() %}..{% end %}` /
`{% display_math() %}..{% end %}` shortcodes, whose bodies bypass Markdown — so
equations are immune and `smart_punctuation` can stay on globally. `just check`
runs `scripts/check_math.py`, which fails on any raw `$..$` typed by
habit (escape a literal dollar in prose as `\$`).

## Developing

Requires [`just`](https://github.com/casey/just) and official
[`zola`](https://www.getzola.org/) **v0.22.1** (any install; a stock release is
fine — the config is standard `config.toml`).

```
just serve     # live-reloading zola server (drafts included)
just build     # `zola build` into public/ (production; excludes drafts)
just check     # lint math wrapping, then validate internal links & markup
just demos     # compile demos/*/ to wasm under static/demos/  (needs wasm-pack)
just --list    # all recipes
```

## Deploying

`.github/workflows/deploy.yml` builds on every push to `master` (installs
official zola v0.22.1, runs `zola build`) and publishes
`public/` to GitHub Pages. **One-time manual step:** in repo Settings → Pages,
set Source = "GitHub Actions".

Served at the custom domain `mark.schultz-wu.com` (`base_url` in `config.toml`).
The domain is wired up three ways, all of which must agree:

- `static/CNAME` contains `mark.schultz-wu.com`; Zola copies `static/` into
  `public/`, so the artifact GitHub Pages publishes carries `public/CNAME`.
- DNS: a `CNAME` record for host `mark` → `mark-schultz-wu.github.io.`
  (a subdomain, so a CNAME record; an apex would need A records to GitHub's IPs).
- Settings → Pages → Custom domain = `mark.schultz-wu.com`, Enforce HTTPS on.

The wasm demos (`just demos`) are **not** built in CI yet — they only appear on
a hidden page, so they're deferred. Add a `wasm-pack` build step before
`zola build` when a demo goes on a public post.
