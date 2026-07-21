#!/usr/bin/env python3
"""Fail if any content/ Markdown contains raw `$..$` / `$$..$$` math.

Math must be authored inside the {% inline_math() %} / {% display_math() %}
shortcodes, whose bodies bypass Markdown -- so smart_punctuation (' " --) and
emphasis (_ *) never touch equation internals. A bare `$x_i$` typed by habit
would instead be silently mangled by the Markdown renderer, with no error at
build time. This lint is the guard rail that used to be provided automatically
by the old content-src/ -> content/ wrapping preprocessor.

Protected (never flagged): fenced + inline code, template tags, and the bodies
of the inline_math/display_math shortcodes themselves. Every OTHER paired
shortcode (aside, warning, figure, demo, ...) is recursed into, since its body
is re-rendered through the Markdown filter and would mangle raw math too.

A literal dollar sign in prose must be escaped as `\\$` (which the tokenizer
skips). Exit status is nonzero iff violations are found.
"""
import re, os, sys

SRC = "content"
TERMINAL = {"inline_math", "display_math"}  # bodies are raw math: OK, don't recurse

TOKEN = re.compile(
    r'(?P<fence>```[\s\S]*?```)'                                                 # fenced code
    r'|(?P<pair>\{%\s*(?P<pairname>\w+)\([^)]*\)\s*%\}[\s\S]*?\{%\s*end\s*%\})'  # paired shortcode
    r'|(?P<tag>\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\})'                                 # template tag
    r'|(?P<code>`[^`\n]*`)'                                                      # inline code
    r'|(?P<disp>\$\$[\s\S]*?\$\$)'                                              # raw display math
    r'|(?P<inl>\$[^$\n]+?\$)'                                                    # raw inline math
)
PAIR_SPLIT = re.compile(r'^(\{%\s*\w+\([^)]*\)\s*%\})([\s\S]*)(\{%\s*end\s*%\})$')


def scan(body, base, hits):
    """Collect (abs_offset, raw_text) for every unwrapped math span in `body`."""
    for tok in TOKEN.finditer(body):
        d = tok.groupdict()
        if d['disp'] is not None or d['inl'] is not None:
            if tok.start() > 0 and body[tok.start() - 1] == '\\':
                continue  # escaped literal dollar, e.g. \$5
            hits.append((base + tok.start(), tok.group(0)))
        elif d['pair'] is not None and d['pairname'] not in TERMINAL:
            sp = PAIR_SPLIT.match(d['pair'])
            open_t, inner, _ = sp.group(1, 2, 3)
            scan(inner, base + tok.start() + len(open_t), hits)
        # fence / code / tag / terminal shortcode: protected, skip


def check_file(path):
    text = open(path).read()
    m = re.match(r'^\+\+\+\n[\s\S]*?\n\+\+\+\n', text)
    start = m.end() if m else 0
    hits = []
    scan(text[start:], start, hits)
    out = []
    for off, raw in hits:
        line = text.count('\n', 0, off) + 1
        snippet = raw.replace('\n', ' ')[:60]
        out.append((line, snippet))
    return out


def main():
    n_bad = 0
    for root, _, files in os.walk(SRC):
        for f in files:
            if not f.endswith('.md'):
                continue
            path = os.path.join(root, f)
            for line, snippet in check_file(path):
                print(f"{path}:{line}: raw math outside a shortcode: {snippet}")
                n_bad += 1
    if n_bad:
        print(f"\n{n_bad} unwrapped math span(s). Wrap them in "
              "{% inline_math() %}..{% end %} / {% display_math() %}..{% end %} "
              "(or escape a literal dollar as \\$).", file=sys.stderr)
        return 1
    print("math check ok: no unwrapped $..$ in content/")
    return 0


if __name__ == '__main__':
    sys.exit(main())
