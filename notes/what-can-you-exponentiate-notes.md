# Notes: "What can you exponentiate?"

Working notes, not prose. Audience: non-mathematical (curious, comfortable with
school algebra, maybe programmers). Question: for `a^b`, what kinds of things can
`a` and `b` be so that the expression still means something?

## Core claim (candidate)

`a^b` is not one operation. It is a family of operations that share one job:
**turning adding into multiplying**, `a^(b+c) = a^b · a^c`.

- The base `a` lives in a world where you can *multiply*.
- The exponent `b` lives in a world where you can *add* (and count).
- These need not be the same world. Most of the surprises come from noticing that.

Alternative framing: each time we widen what `b` can be, we have to *demand
more* of `a`. The article is a ladder of "what do we need from the base so that
this new kind of exponent makes sense?"

"Sensible interpretation" test, stated plainly: which of the familiar rules
still hold?

1. `a^(b+c) = a^b · a^c`
2. `(a^b)^c = a^(b·c)`
3. `(a·b)^c = a^c · b^c`

Watching these rules break one by one is the spine of the piece.

## The ladder (beats, roughly in order)

### 1. Counting exponents: `b = 1, 2, 3, ...`
- `a^3 = a·a·a`. Repeated multiplication.
- Exponent only needs to *count*. Base only needs a multiplication that doesn't
  care about brackets (associativity).
- Already works for things that aren't numbers: matrices, permutations, Rubik's
  cube moves, string concatenation (`"ab"^3 = "ababab"`), function composition
  (`f^3 = f∘f∘f`).
- Rule 3 already fails for things where order matters: `(AB)^2 = ABAB ≠ AABB`.
  Good early "uh oh" moment.

### 2. Zero: `a^0 = 1`
- Empty product. Needs the base world to have a "do nothing" element (1, the
  identity matrix, the empty string, the identity function).
- Forced by rule 1: `a^0 · a^1 = a^1`.
- **`0^0`**: genuinely contested in some contexts, but `1` is the answer that
  makes counting work (see beat 7). Knuth, "Two Notes on Notation", argues for 1.

### 3. Negative exponents: `a^(-1)`
- Needs undo: an inverse. `a^(-1)` is "the thing that cancels `a`".
- Fails for `0`, for non-invertible matrices, for strings (can't un-append).
- Notation trap worth a sidebar: `f^(-1)` = inverse function, but
  `sin^2 x` = `(sin x)^2` and `sin^(-1)` = arcsin. Same superscript, different
  meanings, in the same textbook.

### 4. Fractional exponents: `a^(1/2)`
- Rule 2 forces `(a^(1/2))^2 = a`, so `a^(1/2)` must be a square root.
- Two problems: *existence* (does a root exist?) and *choice* (which one?).
- Classic breakage: `(-8)^(1/3) = -2`, but `(-8)^(2/6) = ((-8)^2)^(1/6) = 64^(1/6) = 2`.
  Same exponent, different answer. Fix: restrict to positive bases.
- So fractions in the exponent demand a lot of the base: positive reals, and a
  convention for picking roots.

### 5. Real exponents: `2^π`
- No longer "multiply π times". Defined by approximation: `2^3`, `2^3.1`, `2^3.14`, ...
  and the answers settle down.
- Needs the base world to have limits (completeness) and to behave smoothly.
- First point where the exponent stops being about counting at all.

### 6. The flip: fix the base at `e`, make the exponent wild
- `e^x = 1 + x + x²/2 + x³/6 + ...`
- This recipe only uses adding, multiplying, dividing by whole numbers, and
  limits. So **anything** with those operations can go in the exponent.
- Complex numbers: `e^(iθ)` = rotation by θ. `e^(iπ) = -1` as "turn halfway
  round". Strong visual.
- Matrices: `e^(tA)` solves systems that evolve over time (populations,
  circuits, springs). Rotations in 3D are `e^(matrix)`.
- Operators: `e^(h · d/dx) f(x) = f(x + h)`. "Exponentiating a derivative is a
  shift." Lovely but maybe too far for the audience; keep as an aside.
- Rule 1 fails for matrices that don't commute: `e^(A+B) ≠ e^A e^B` in general.
  Holds when `AB = BA`. This is the reason quantum mechanics and robotics have
  extra correction terms (Baker–Campbell–Hausdorff) — mention, don't explain.

### 7. Sets: `A^B` = all functions from `B` to `A`
- Count: if `B` has 3 elements and `A` has 2, there are `2^3 = 8` functions.
  Exponent = "how many choices, how many times".
- `0^0 = 1`: exactly one function from the empty set to the empty set.
- `2^S` = all subsets of `S` (each element: in or out).
- Rule 2 becomes **currying**: a function of two inputs is the same as a
  function that returns a function. `(A^B)^C = A^(B×C)`. Good programmer hook.
- Infinite sets: `2^(ℵ₀)` = size of the real numbers, strictly bigger than the
  whole numbers (Cantor). Continuum hypothesis as a one-line teaser.

### 8. Same notation, different answers: ordinals vs cardinals
- As *ordinals* (sizes of orderings), `2^ω = ω`. As *cardinals* (sizes of sets),
  `2^(ℵ₀) > ℵ₀`. Same-looking expression, answers of very different size.
- Purpose in the article: the symbol `^` doesn't carry meaning by itself; the
  world you're in does. Maybe cut if it overloads.

### 9. Cryptography: exponents and bases from different worlds
(This is where the user's own expertise shows; probably the payoff section.)
- Diffie–Hellman: `g^x mod p`. Base is a number mod `p`; exponent is a
  secret whole number.
- Fermat: `g^(p-1) = 1 mod p`, so exponents only matter **mod `p-1`**. The
  exponent lives in a *different* clock arithmetic than the base. This is
  exactly the "two worlds" claim made concrete.
- RSA: exponents live mod `φ(N)`; knowing that world is the secret.
- Elliptic curves: the "same" operation is written `x·P` (scalar
  multiplication). Whether you call it exponentiation or multiplication is just
  notation for "do the group operation `x` times".
- Computing `g^x` for huge `x`: square-and-multiply. ~2·log₂(x) steps, not `x`.
  The hard direction (recover `x` from `g^x`) is the discrete log. Asymmetry
  between the easy and hard direction is the whole point.

### 10. Odd corners (pick at most one or two)
- **`i^i`**: `= e^(i · log i)`, and `log i` has infinitely many values
  (`iπ/2 + 2πik`). So `i^i = e^(-π/2 - 2πk)`: infinitely many answers, all real.
  Principal value ≈ 0.2079. Shows the cost of general `a^b = e^(b log a)`.
- **p-adic exponents**: for `a ≡ 1 mod p`, `a^x` makes sense for `x` a p-adic
  integer. Probably too far for this audience.
- **Fractional iteration**: a "half-iterate" `f^(1/2)` with `f^(1/2)∘f^(1/2) = f`.
  Exists for some `f`, not unique. Functional square roots.
- **Fractional derivatives**: `(d/dx)^(1/2)`. Real thing, used in physics.
- **Exponentials in category theory** (exponential objects / cartesian closed
  categories): the formal version of beat 7. Mention in a footnote at most.
- Tetration / power towers: "what comes after exponentiation?" possible closer.

## Possible structure

- Hook: a kid's question ("what is 2 to the half?") or `i^i` being real.
- Body: the ladder, each rung = "new kind of exponent → new demand on base →
  which rule broke".
- Turn: flip to fixing the base (`e^x`), exponent becomes the interesting thing.
- Payoff: crypto, where base and exponent visibly live in different worlds.
- Close: the symbol is shorthand for a *relationship* between an adding world
  and a multiplying world.

A summary table could work well near the end:

| exponent `b` | what `a` needs | example | rule that can break |
|---|---|---|---|
| 1, 2, 3, ... | associative multiply | matrices, strings | `(ab)^c` |
| 0 | identity | `a^0 = 1` | — |
| negative | inverses | `2^-1 = 1/2` | fails for 0 |
| fractions | roots, a choice of root | `4^(1/2)` | `(-8)^(2/6)` |
| reals | limits, smoothness | `2^π` | — |
| anything (base `e`) | add, multiply, limits | `e^(iπ)`, `e^A` | `e^(A+B)` |
| sets | — (it's counting) | `2^S` | — |
| integers mod p-1 | group mod p | `g^x mod p` | — |

## Visual / demo ideas (Rust→wasm, if wanted)

- Complex exponential: drag θ, watch `e^(iθ)` walk the circle; extend to
  `e^(a+ib)` as a spiral.
- Rational exponents of a negative number: plot all candidate roots on the
  circle to show where the ambiguity comes from.
- Counting functions: small sets `A`, `B`, enumerate all arrows; count matches `|A|^|B|`.
- Square-and-multiply step-through vs naive repeated multiplication.
- Matrix exponential: `e^(tA)` acting on a point cloud as `t` slides (rotation,
  shear, spiral sink).

## Open questions for Mark

- Audience: "non-mathematical" — general public, or programmers/engineers?
  Decides whether currying and crypto are hooks or digressions.
- Length and register: one long post, or a short series (numbers → `e^x` →
  sets/crypto)?
- How much notation is allowed? Series for `e^x`: show it, or describe it in words?
- Is crypto the climax or a side trip? It's the most "you" part.
- Standalone, or link it to the lattice series in any way?
- Keep the ordinal/cardinal contrast, or cut it for focus?

## Facts to double-check before writing

- `(-8)^(2/6)` example: make sure the "different answer" framing is honest
  (it depends on order of operations / convention; state the convention).
- `i^i` values: `e^(-π/2 - 2πk)`, k ∈ ℤ; principal ≈ 0.20788.
- `e^(A+B) = e^A e^B` when `AB = BA` (sufficient, not necessary — say "in
  general fails", avoid claiming iff).
- Ordinal `2^ω = ω` (sup of `2^n` over finite n). Cardinal `2^(ℵ₀) = |ℝ|`.
- p-adic condition: binomial `a^x` needs `a ≡ 1 mod p` (any odd a for p = 2);
  `exp(x log a)` needs `a ≡ 1 mod 4` for p = 2. See the map file.
- Square-and-multiply cost: ≤ 2⌊log₂ x⌋ multiplications.

## References to look at

- Knuth, "Two Notes on Notation" (1992) — `0^0`, notation conventions.
- 3Blue1Brown: "What is Euler's formula actually saying?" and
  "How (and why) to raise e to the power of a matrix".
- Tristan Needham, *Visual Complex Analysis* — pictures for beat 6.
- Wikipedia, "Exponentiation" — has a good "generalizations" section to
  sanity-check coverage.
- Any intro to cardinal arithmetic for the `2^(ℵ₀)` / ordinal contrast.
