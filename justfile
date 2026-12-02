# Content is authored directly in content/ (standard Zola). Math goes inside
# {% inline_math() %} / {% display_math() %} shortcodes, whose bodies bypass
# Markdown so smart_punctuation & emphasis never touch equation internals.
# `just check` lints for raw $..$ typed by habit. Zola builds content/ directly.

# List available recipes.
default:
    @just --list

# Live-reloading dev server, drafts included.
serve:
    zola serve --drafts

# Build the site into public/ (production: excludes draft = true posts).
build:
    zola build

# Static build into public/ INCLUDING draft = true posts (preview WIP output).
build-drafts:
    zola build --drafts

# Lint: fail on raw $..$ math outside inline_math/display_math shortcodes.
check-math:
    uv run --no-project python -I scripts/check_math.py

# Render every equation (drafts included) with the KaTeX version the site loads,
# errors on. Needs node/npm; KaTeX is pinned in scripts/package-lock.json.
check-katex:
    npm ci --prefix scripts --ignore-scripts --no-audit --no-fund
    zola build --drafts --force -o .katex-build
    node scripts/check_katex.js .katex-build templates/base.html

# Validate math wrapping, then internal links and markup.
check: check-math
    zola check

# Kept separate from `build` so the site builds without the wasm toolchain.
# Compile every Rust crate in demos/ to wasm under static/demos/<name>/.
demos:
    #!/usr/bin/env bash
    set -euo pipefail
    command -v wasm-pack >/dev/null || { echo "wasm-pack not found: cargo install wasm-pack"; exit 1; }
    for d in demos/*/; do
      name=$(basename "$d")
      [ -f "$d/Cargo.toml" ] || continue
      echo "building demo $name"
      wasm-pack build "$d" --release --target web --no-typescript \
        --out-dir "../../static/demos/$name" --out-name "$name"
    done

# Remove generated build output (content/ is source now — never removed).
clean:
    rm -rf public .katex-build
