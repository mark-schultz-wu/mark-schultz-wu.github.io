+++
title = "Authoring kit reference"
date = 2026-07-02
# hidden dev smoke-test: no taxonomies, so it can't leak ghost tags/series
[extra]
hidden = true
+++
A hidden reference page exercising every shortcode in the authoring kit. Not
listed anywhere; reachable only by URL. Use it as a smoke test after template
changes.

# Math

Inline math like {% inline_math() %}e = mc^2{% end %} and a prime {% inline_math() %}f'(x){% end %} (curly-quote-safe), plus a
display block:

{% display_math() %}
\Pr[\,\|e\| > t\,] \le 2\exp\!\left(-\frac{t^2}{2\sigma^2}\right).
{% end %}

Math is authored inside the `inline_math` / `display_math` shortcodes, whose
bodies bypass Markdown, so `smart_punctuation` never touches it. `just check`
flags any raw `$...$` left over.

# Callouts

{% aside(title="Aside") %}
Asides hold tangential remarks. They render **Markdown**, including math such as
{% inline_math() %}\sigma^2{% end %} and links like [the LWE post](@/blog/lattices-for-programmers-pt1.md).
{% end %}

{% warning() %}
Warnings flag caveats. Math here is also safe: {% inline_math() %}\|x\|_\infty \le q/2{% end %}.
{% end %}

# Figure

{{ figure(src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Lattice_of_the_divisibility_of_60.svg/320px-Lattice_of_the_divisibility_of_60.svg.png", caption="A *figure* with a Markdown caption.", width="240px") }}

# Interactive demo

The demo below is a real Rust → wasm demo (`demos/noise-budget/`) — an LWE
noise-budget visualizer. Build it with `just demos`; until then it degrades
gracefully to the fallback text.

{% demo(name="noise-budget") %}
LWE noise-budget demo (build with `just demos`).
{% end %}

# Footnotes

Footnotes collect at the bottom.[^ex]

[^ex]: Like this one.
