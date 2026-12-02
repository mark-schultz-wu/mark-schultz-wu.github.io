# What can you exponentiate? — notes

Self-contained working notes for a possible article. Not prose. Supersedes the
three earlier files (`what-can-you-exponentiate-notes.md`, `-map.md`,
`-properties.md`).

**Status of the facts.** The catalog in §4 was checked once by a research pass
(about 140 claims; corrections merged). The property classification in §4 and the
patterns in §5 are newer and **not yet checked**. Open items are in §8.

---

## 1. The question and the claim

**Question.** For an expression `a^b`, what kinds of things can `a` and `b` be
so that the expression still means something?

**Audience.** Non-mathematical: curious readers who are comfortable with school
algebra, and maybe programmers. (Open: general public or programmers? See §7.)

**Candidate claim.** `a^b` is not one operation. It is a family of operations
that share one job: they **turn adding into multiplying**,

  `a^(b+c) = a^b · a^c`.

- The base lives in a world where you can multiply.
- The exponent lives in a world where you can add.
- These need not be the same world. Most of the surprises come from that.

**Supporting observations** (developed in §5):

- Only one setting keeps every familiar property: positive real numbers.
  Every generalization gives something up. The interesting question is *what*.
- The sum law above is the property people refuse to give up. Some things are
  called "exponentials" with almost nothing else.
- When the sum law does break, people usually repair it with a correction term
  instead of dropping it.

---

## 2. The properties of exponentiation

These are what "still means something" can mean. Each generalization in §4 is
described by which of these it keeps.

**The three laws**

- **Sum law.** `a^(b+c) = a^b · a^c`. The exponent's addition becomes the base's
  multiplication.
- **Power law.** `(a^b)^c = a^(b·c)`. The exponent's multiplication becomes
  repeated powering.
- **Product law.** `(a·b)^c = a^c · b^c`. Raising to a power respects the base's
  multiplication. Needs the base to commute.

Plus **normalization**: `a^0 = 1`, `a^1 = a`. (For the function `exp`:
`exp(0) = 1`, and `exp(x) ≈ 1 + x` for small x.)

**Good behaviour**

- **Single-valued.** One answer; no choice of branch, root or convention.
- **Total.** Defined for every base and exponent you intended.
- **Has a log.** You can recover the exponent from the result. Two halves:
  every element is reached (surjective), and different exponents give different
  results (injective).
- **Continuous / a flow.** The result changes smoothly with the exponent; for
  `exp`, `d/dt e^(tx) = x·e^(tx)`.
- **Order.** Powers of positive things are positive; bigger exponent, bigger
  result (for a base above 1).
- **Natural.** Structure-preserving maps commute with it:
  `φ(a^b) = φ(a)^b`. Nearly everything has this. It is why one notation can
  serve so many settings.

Ways a law can "hold": exactly; under a condition; up to natural isomorphism
(sets, types, categories); only as an inequality or containment; or with a
correction term.

---

## 3. Five ways to define `a^b`

Almost every generalization uses one or more of these:

1. **Repeat.** `a^n` = apply the operation n times. Needs an associative (or at
   least power-associative) operation. Exponent: counting numbers, then
   integers if there are inverses.
2. **Solve for it.** Define `a^(1/n)` or `a^t` as whatever makes the laws hold,
   e.g. `(a^(1/n))^n = a`. Raises existence and uniqueness questions.
3. **Series / flow.** `exp(x) = 1 + x + x²/2! + x³/3! + …`, or the value at t = 1
   of the solution of `y'(t) = x·y(t)`, `y(0) = 1`. Needs addition,
   multiplication, division by whole numbers, limits. The base is fixed at `e`;
   the exponent becomes the interesting object.
4. **Through the log.** `a^b := exp(b · log a)`. Inherits every problem of the
   log: branches, non-uniqueness, non-commutativity.
5. **Functions.** `A^B` := all maps from B to A. Base and exponent are the same
   kind of object. The laws become structural facts (currying).

A sixth, looser one: **functional calculus**. For an operator, apply a function
to its eigenvalues (or its symbol). `A^s` is the case `λ ↦ λ^s`.

---

## 4. Catalog, with what each one keeps

Format per entry: what it is; **keeps**; **loses** (and the condition, if a law
holds only sometimes). "All laws" = sum, power and product law.

### 4.1 Repetition in algebraic structures

- **Monoids** (strings, matrices, function composition, cube moves). `a^n`,
  n ≥ 0. Keeps: sum and power law, single-valued, total. Product law only when
  `ab = ba` — `(AB)^2 = ABAB ≠ A²B²`. No log. Normalization needs an identity.
- **Groups.** `g^n`, n ∈ ℤ. As monoids, plus negative exponents. The exponent
  only matters mod the order of g (Fermat/Euler/Lagrange).
- **Additive notation.** `n·x` in an abelian group, `[n]P` on elliptic curves.
  Same operation; abelian, so all laws hold. Exponentiation and multiplication
  are one operation in two notations.
- **Square-and-multiply / addition chains.** Not a new operation: an
  algorithm that *uses* the sum and power laws to compute `a^n` in about
  2·log₂ n steps.
- **Profinite and p-adic exponents in groups.** `g^x` for x ∈ Ẑ (profinite
  groups) or x ∈ ℤ_p (pro-p groups). Defined by continuity, so continuity is
  built in. Laws as for groups.
- **Rational powers in groups (Mal'cev).** Every torsion-free nilpotent group
  embeds in a uniquely divisible one (its ℚ-completion; for finitely generated
  groups, a lattice in a simply connected nilpotent Lie group, Mal'cev 1949).
  Keeps sum and power law, single-valued (unique roots are the hypothesis).
  Loses product law. Related: Lazard correspondence; P. Hall's binomial rings.
- **One-parameter subgroups.** `g^t` for real t when g lies on a homomorphism
  ℝ → G. Keeps sum and power law, continuous. Loses: total (not every g lies on
  one), single-valued (the subgroup can be non-unique), product law.
- **Exponential groups / A-groups** (Lyndon 1960; Myasnikov–Remeslennikov
  1996). A whole ring A acts as exponents, by axiom. E.g. free groups with
  polynomial exponents `F^(ℤ[t])`, used to solve equations over free groups.
  Keeps sum and power law. Product law only in a conjugation-compatible form.
- **Group-ring exponents.** For a G-module: `x^(a + bσ) = x^a · (σx)^b`;
  exponent in ℤ[G]. Iwasawa theory, Stickelberger; class-group actions in
  isogeny crypto (CSIDH). Keeps all laws.
- **Conjugation `g^h = h⁻¹gh`**, right actions `x^g`, Galois `x^σ`. Exponents
  can be multiplied (`(x^g)^h = x^(gh)`) and the product law holds
  (conjugation is an automorphism), but exponents **cannot be added**: no sum law.
- **Frobenius.** In a commutative ring of characteristic p, `x ↦ x^p` is a ring
  homomorphism: `(a+b)^p = a^p + b^p`. A single power map with an extra
  property. Bijective on finite fields.
- **Power-associative algebras (octonions).** Not associative, but `x^n` is
  well defined. Minimal setting where the sum and power laws survive. Loses
  product law.
- **Powers of ideals** `I^n`: all laws. **Symbolic powers** `I^(n)`: only
  containment, `I^(m) I^(n) ⊆ I^(m+n)` — a law weakened to an inequality.
- **Tensor and Cartesian powers** `V^⊗n`, `X^n`; **line bundles** `L^⊗n`: all
  laws, up to isomorphism.
- **Symmetric and exterior powers** `Sym^n`, `Λ^n`: fail as powers. But Sym
  itself is exponential-like: `Sym(V⊕W) ≅ Sym V ⊗ Sym W`. **The law moves from
  the exponent to the base.**
- **Roots of line bundles.** Exist only when the degree allows; non-unique
  (a torsor under n-torsion). On a Riemann surface, square roots of the
  canonical bundle K are spin structures / theta characteristics (Atiyah 1971);
  not a general fact about spin structures.
- **Power structures on the Grothendieck ring of varieties.**
  `(1 + Σ a_i t^i)^[X]`: **the exponent is a variety.** Built from symmetric
  products. E.g. the Hilbert-scheme generating series of X is that of a point of
  affine space raised to the power [X] (Gusein-Zade, Luengo, Melle-Hernández
  2004). Laws are the axioms (power law: check).
- **Toric monomials** `x^m`, m ∈ ℤ^n or a cone. All laws; negative m needs x
  invertible. Varieties are built from semigroups of exponents.
- **Chern character.** `ch(L) = e^(c₁(L))`. exp turns K-theory (⊕, ⊗) into
  rational cohomology (+, ·): literally the adding-to-multiplying map between
  rings. Keeps sum law; needs ℚ coefficients.
- **Deligne categories Rep(S_t).** "Representations of S_n" for complex t.
  Interpolates a family; not an operation with laws. Doesn't fit the scheme.
- **Adams operations** ψ^k on K-theory and λ-rings. Generalize "k-th power"; on a
  line bundle, `ψ^k L = L^k`. Keep power law (`ψ^k ψ^l = ψ^(kl)`) and product
  law (ring homomorphism). **Drop the sum law.**
- **Steenrod operations** ("power operations"). Total square is a ring
  homomorphism (Cartan formula: a product law). Adem relations replace the
  power law. Footnote at most.
- **Formal groups.** `[n](x)` = multiplication-by-n series. Sum law holds with
  the group law F in place of +: `[m+n] = F([m], [n])`. Power law holds. Over
  any ℚ-algebra, the formal log identifies a commutative one-dimensional formal
  group with ordinary addition; over ℤ_(p) the log need not be integral, which
  is where heights come from.
- **Graph powers** `G^k` (connect vertices within distance k). Repetition of a
  reflexive relation; `(G^a)^b = G^(ab)`.

### 4.2 Numbers: widening the exponent

- **Positive reals, real exponents.** The school ladder ℕ → ℤ → ℚ → ℝ.
  **Keeps everything**: all laws, single-valued, total, log, continuous, order.
  The reference point for every other entry.
- **Negative base, rational exponent.** Works only for odd denominators
  (real odd roots). The power law breaks once an even root meets a positive
  intermediate: `(-8)^(1/3) = -2`, but `((-8)^2)^(1/6) = 2`. Not total,
  not continuous.
- **Complex numbers.** `a^b = exp(b log a)`; log has infinitely many values.
  - Principal value: single-valued; **sum law holds** for a fixed base; **power
    law fails** (`((-1)^2)^(1/2) = 1 ≠ -1`); **product law fails**
    (`((-1)(-1))^(1/2) = 1 ≠ i·i`).
  - Multivalued: laws hold as set equalities or inclusions; single-valued lost.
  - `i^i = e^(-π/2 - 2πk)`: infinitely many values, all real; principal ≈ 0.2079.
- **`0^0`.** 1 in combinatorics, algebra, power series (makes normalization and
  the sum law work; one function from the empty set to itself). Undefined as a
  limit: `x^y` is not continuous at (0,0). Knuth, "Two Notes on Notation".
- **Exponential fields.** A field with a homomorphism `(K,+) → (K^×,·)`: the sum
  law *is* the definition. Tarski's decidability problem for ℝ with exp is
  **still open**; Wilkie (1996) proved model completeness and o-minimality;
  Macintyre–Wilkie (1996) proved decidability *if* Schanuel's conjecture holds.
  Zilber's pseudo-exponentiation.
- **Surreal numbers.** Gonshor's exp: sum law, bijection onto the positive
  surreals, order-preserving. `ω^x` gives the normal form.
- **Hahn / Puiseux / Levi-Civita series.** `t^γ` with γ rational, real, or in any
  ordered abelian group.
- **Transseries.** Formal series closed under exp and log (Écalle,
  van der Hoeven). Ordered; exp and log are inverse.
- **Ordinals.** `α^β` by transfinite recursion. Sum and power law hold;
  **product law fails**: `(ω·2)^2 = ω^2·2 ≠ ω^2·4`. Continuous in the exponent.
  `2^ω = ω`.
- **Cardinals.** `κ^λ` = size of the set of functions λ → κ. **All three laws hold,
  but ZFC does not determine the values.** `2^ℵ₀ = |ℝ|`; CH. Easton (1970):
  assuming GCH, for any non-decreasing F on regular cardinals with
  cf F(κ) > κ, some forcing extension has `2^κ = F(κ)`. Singulars differ
  (Silver; Shelah's pcf bounds). Not strictly monotone:
  `2^ℵ₀ = 3^ℵ₀ = ℵ₀^ℵ₀`.
- **Same notation, different answers.** Ordinal `2^ω = ω`; cardinal
  `2^ℵ₀ > ℵ₀`.
- **Finite fields.** `x ↦ g^x` is an isomorphism ℤ/(q−1) → F_q^×. All laws;
  has a log (the discrete log), which is hard to compute. There is no
  nontrivial exp `(F_p,+) → (F_p^×,·)` (orders p and p−1): the sum law is
  impossible there.
- **Nimbers.** The nimbers below `2^(2^n)` are the field F_(2^(2^n)). All ordinals
  under nim operations form an algebraically closed field of characteristic 2.
- **p-adic numbers.** `exp(x)` converges only for `v_p(x) > 1/(p−1)` (not total;
  log inverts it there). Two different `a^x` for x ∈ ℤ_p:
  - binomial `Σ C(x,n)(a−1)^n`: needs `a ≡ 1 mod p` (any odd a for p = 2);
  - `exp(x log a)`: needs `a ≡ 1 mod 4` for p = 2.
  They disagree: `log₂(−1) = 0`, so the second gives 1, but `(−1)^x = ±1` by
  parity. (Robert, GTM 198, §V.4.)
- **Artin–Hasse exponential.** Variant with p-integral coefficients. Loses the
  sum law — the price of integrality. Truncated exp in characteristic p: sum law
  only under low nilpotency.
- **Binomial rings.** Rings where `C(α, n)` makes sense; `(1+x)^α` for any α in
  the ring. All laws (sum law = Vandermonde's identity).
- **Divided powers.** Formal `x^n/n!` without dividing by n!. Laws hold with
  combinatorial factors: `γ_m(x)γ_n(x) = C(m+n, m) γ_(m+n)(x)`.
- **Dirichlet series.** `ζ(s)^z`, complex z, gives divisor functions `d_z(n)`;
  `f^(*z)` under Dirichlet convolution for f(1) = 1 (Selberg–Delange). All laws.
- **Tate's thesis.** Quasicharacters `|x|^s` on ideles.
- **Dual numbers.** `exp(a + bε) = e^a(1 + bε)`, ε² = 0. Forward-mode automatic
  differentiation.
- **Split-complex numbers.** `exp(jφ)` = hyperbolic rotation (Lorentz boost).
  exp reaches only part of the plane.
- **Quaternions / Clifford algebras.** `exp(θu) = cos θ + u sin θ`; acting by
  conjugation it rotates by **2θ** about u, hence half-angle rotors
  `exp(−Bθ/2)`. Sum law only for the same axis. exp reaches every nonzero
  quaternion but not injectively.
- **Tropical semiring.** `x^n` becomes `n·x`. Everything holds trivially.
  Maslov: `max(a,b) = lim h·log(e^(a/h) + e^(b/h))`.
- **Jackson q-exponential.** `e_q(x + y) = e_q(x) e_q(y)` **fails for commuting
  x, y, holds when `yx = qxy`** (Schützenberger 1953; unverified). A twisted
  commutation rule restores the law.
- **Tsallis q-exponential** `[1 + (1−q)x]^(1/(1−q))`. Unrelated to Jackson's.
  `e_q(x)e_q(y) = e_q(x + y + (1−q)xy)`: sum law with a deformed addition.
- **Falling factorial powers** `x(x−1)…(x−n+1)`. Sum law fails, but the binomial
  theorem survives (Vandermonde). Umbral calculus.

### 4.3 The exponential function on structures

- **Matrices.** `e^A`; solves `x' = Ax`. Sum law only when AB = BA. Power law for
  integer powers. Total, single-valued, a flow. exp reaches all of GL(n,ℂ), not
  all of GL(n,ℝ). Natural: `e^(PAP⁻¹) = P e^A P⁻¹`.
- **Baker–Campbell–Hausdorff.** The correction when matrices don't commute:
  `e^A e^B = e^(A + B + ½[A,B] + …)`. Sum law with a corrected sum.
- **Banach algebras.** As matrices.
- **Lie algebra → Lie group.** `exp: 𝔤 → G`. Rotations from so(3). A local
  diffeomorphism near 0. Reaches everything for compact connected groups; not
  for SL(2,ℝ) (e.g. `diag(−2, −1/2)`: every trace < −2 is missed).
  Naturality, `φ(exp X) = exp(dφ X)`, is its key property.
- **Diffeomorphism groups.** exp exists but is not even locally surjective
  (Freifeld 1968, Koppell 1970; survey Milnor 1984 — attribution unverified).
- **Nilpotent elements, derivations.** exp of a nilpotent element is a finite
  sum. exp of a locally nilpotent derivation is an automorphism: it **turns the
  Leibniz rule into multiplicativity**. Hasse–Schmidt derivations in char p.
- **Flows of vector fields.** `exp(tX)`. Sum law in t for one field; fails
  across non-commuting fields. Total only for complete fields.
- **Shift operator.** `e^(h·d/dx) f(x) = f(x + h)`: Taylor's theorem as
  exponentiation. Needs analytic f.
- **Riemannian exponential map.** `exp_p(v)` = follow the geodesic from p along v
  for unit time. No group, so the sum law holds only along one geodesic. Total
  and surjective iff complete (Hopf–Rinow); injective only within the injectivity
  radius. Natural only for isometries. Used in optimization on manifolds,
  robotics, shape statistics.
- **Operator semigroups.**
  - Heat `e^(tΔ)`: **only t ≥ 0 — the exponent can't be negative**
    (irreversibility).
  - Schrödinger `e^(−itH)`: a full group (Stone's theorem). Hille–Yosida.
- **Time-ordered / path-ordered exponentials.** Dyson series, product integrals,
  Magnus expansion; holonomy and Wilson loops. The sum law becomes
  concatenation of time intervals.
- **Path signatures.** Chen's iterated integrals; signature of a concatenation =
  product of signatures. Rough paths.
- **Stochastic (Doléans-Dade) exponential.** Solves `dZ = Z dX`. For continuous
  X with X₀ = 0, `Z = exp(X − ½[X])` (jumps add a factor). Yor:
  `E(X)E(Y) = E(X + Y + [X,Y])` — sum law with a corrected sum (unverified).
  Geometric Brownian motion.
- **Wick exponential, Gaussian multiplicative chaos.** `:e^(γφ):` for a field too
  rough for pointwise values. Products pick up a scalar factor; GMC exists only
  below a threshold γ (Kahane). Liouville quantum gravity.
- **Grassmann exponentials.** `exp(θη) = 1 + θη` for anticommuting θ, η. Sum law
  for even (commuting) elements. Gaussian integrals give determinants and
  Pfaffians.
- **Gibbs states, path integrals.** `e^(−βH)`, `e^(iS/ħ)`. Path integrals are
  not rigorously defined in general.
- **Quantum gates.** `e^(−iHt)`; fractional gates `X^t`, √NOT. Branch and phase
  choices break single-valuedness.
- **Moment generating functions.** `E[e^(tX)]`. `M_(X+Y) = M_X M_Y` **when X, Y
  are independent: independence plays the role of commutativity.** May not exist
  (heavy tails); the characteristic function always does.
- **Exponential formula (combinatorics).** All structures = exp(connected
  ones), for exponential generating functions; species exponential;
  plethystic exponential. Physics version: linked-cluster theorem (all Feynman
  diagrams = exp of connected ones).
- **Characters.** `e(x) = e^(2πix)`: sum law; periodic, so no unique log.

### 4.4 Fractional and complex powers of operators

- **Matrix powers `A^t`.** `exp(t log A)`. Sum law with one log. Single-valued
  and total only with a branch: the principal log needs no eigenvalues on
  ℝ_≤0, including 0 (Higham, Thm 1.31). Power and product law fail.
- **`A^B` for matrices.** `e^(B log A)` and `e^(log A · B)` differ when they
  don't commute. Ambiguous.
- **Positive operators `A^s`** (spectral theorem). Sum and power law;
  single-valued. **Order only for s ∈ [0,1]**: A ≤ B ⇒ A^s ≤ B^s exactly there
  (Löwner–Heinz; unverified here).
- **Operator geometric mean** `A #_t B = A^(1/2)(A^(−1/2) B A^(−1/2))^t A^(1/2)`.
  A way around `A^B`: walk along the geodesic from A to B.
- **Hadamard (entrywise) powers.** All laws, but **positivity fails**: for all
  n×n PSD matrices with nonnegative entries, `A^(∘α)` stays PSD exactly for α ∈ ℕ
  or α ≥ n−2 (FitzGerald–Horn 1977).
- **Fractional Laplacian `(−Δ)^s`.** All laws, but a new property is lost:
  **locality.** Anomalous diffusion, Lévy flights.
- **Pseudodifferential operators.** Complex powers of elliptic operators
  (Seeley 1967): principal symbol of `A^s` is `σ_m(A)^s`, homogeneous of degree
  ms. Needs an Agmon cut to fix the branch. Holomorphic in s. Gives
  `ζ_A(s) = Tr A^(−s)`, zeta-regularized determinants, analytic torsion
  (Ray–Singer 1971). The calculus is closed under these powers.
- **Fourier multipliers.** `(1 − Δ)^(s/2)`; fractional Sobolev spaces.
  Commutative, so everything holds.
- **Fractional calculus.** Riemann–Liouville integrals keep the sum law
  (`I^a I^b = I^(a+b)`); fractional *derivatives* lose it, and different
  definitions (RL, Caputo, Grünwald–Letnikov) disagree.
- **Fractional Fourier transform `F^α`.** Rotation in the time–frequency plane;
  sum law is the defining property; exponent mod 4.

### 4.5 Iterating functions

- **Integer iterates** `f^n = f∘…∘f`. Sum and power law. Product law fails:
  `(f∘g)^2 ≠ f^2∘g^2`. Negative n needs f invertible.
- **Fractional iterates.** g with `g∘g = f` may not exist and need not be unique.
  Abel, Schröder, Koenigs. Kneser (1950): real-analytic `g` with
  `g(g(x)) = e^x` (half-exponential).
- **Continuous iteration.** Does f embed in a flow f^t? Same question as
  "does g lie on a one-parameter subgroup".
- **Tetration and hyperoperations.** Knuth arrows, Ackermann, Conway chains.
  **All laws are gone**; only the recursion `ⁿ⁺¹a = a^(ⁿa)` remains. Kneser also
  gives a real-analytic tetration; Paulsen–Cowgill (2017) uniqueness (unverified).

### 4.6 Probability

- **Convolution powers.** `μ^(*t)`: raise the characteristic function to the
  power t. All laws. Exists for all t > 0 **exactly when μ is infinitely
  divisible** (Lévy–Khintchine); Lévy processes are the flows.
- **Free convolution powers.** `μ^(⊞t)` exists for all t ≥ 1 for *every*
  compactly supported μ (Nica–Speicher 1996). Better totality than classical.

### 4.7 Exponentials as function spaces

- **Sets.** `A^B` = functions B → A; `|A^B| = |A|^|B|`; `2^S` = subsets.
  All laws, up to isomorphism.
- **Types / programming.** Function type `B → A`.
  - Power law = **currying**: `(A^B)^C ≅ A^(B×C)`.
  - Sum law: a function on a sum type is a pair of functions,
    `A^(B+C) ≅ A^B × A^C`.
- **Church numerals.** Exponentiation is application: `n m` computes `m^n`.
- **Cartesian closed categories**; toposes (`Ω^A`); graphs (`G^H`; Hedetniemi's
  conjecture, refuted by Shitov 2019). All laws up to isomorphism.
- **Closed monoidal categories** (internal hom). **Product law fails because ⊗
  is not the product**: for vector spaces `Hom(C, A⊗B) ≇ Hom(C,A) ⊗ Hom(C,B)`.
- **Topological mapping spaces.** **Currying needs a nice category** (compactly
  generated or locally compact spaces).
- **Heyting and Boolean algebras.** `b^a` = "a implies b". All laws become logic
  identities, e.g. `(a or c) ⇒ b` = `(a ⇒ b) and (c ⇒ b)`.
- **Linear logic.** `!` and `?` are called "exponentials". `!⊤ ≅ 1` and
  `!(A & B) ≅ !A ⊗ !B` (Girard 1987): **only normalization and the sum law** —
  the exponential defined by the sum law alone.
- **Species exponential.** `E(F + G) = E(F) · E(G)`.
- **Dependent products** `Π_(b:B) A(b)`: an exponent whose base varies with the
  exponent's points. Right adjoint to pullback.
- **Norms / multiplicative induction** `N_H^G`: the exponent is a finite G-set;
  Tambara functors. Hill–Hopkins–Ravenel. Footnote level.
- **Weak arithmetic.** The laws are provable, but **totality is not**: `IΔ₀`
  doesn't prove exp total.

### 4.8 Lookalikes (superscripts that aren't powers)

- `f^(n)` = n-th derivative; `f^(−1)` = inverse function, but `sin² x` =
  `(sin x)²` and `sin⁻¹` = arcsin.
- Upper tensor indices `v^i`: labels.
- "Exponent of a group" = lcm of element orders: a number, not an operation.
- Kleene star `a* = 1 + a + a² + …`: a sum of powers, but the geometric series
  `1/(1−a)`, not exp.

---

## 5. Patterns

1. **One setting keeps everything: positive real numbers.** Every other
   generalization gives something up; the question is what.
2. **The product law goes first.** It needs commutativity: fails for matrices,
   ordinals, octonions, function iteration, internal homs, complex principal
   values.
3. **The sum law is what makes something an exponential.** Linear logic,
   exponential fields, the species exponential keep almost nothing else and
   are still called exponentials.
4. **When the sum law breaks, a correction term repairs it.**
   - BCH: `A + B + ½[A,B] + …`
   - stochastic: `X + Y + [X,Y]`
   - Tsallis: `x + y + (1−q)xy`
   - formal groups: `F(x, y)`
   - Wick: a scalar factor; divided powers: binomial factors
   - q-exponential: restored by `yx = qxy`
5. **"Commuting" wears many costumes.** Commuting matrices, same rotation axis,
   independent random variables, even Grassmann elements, `yx = qxy`.
6. **Keeping all laws can cost something else.**
   - complex powers: single-valued *or* the laws, not both
   - fractional roots and iterates: existence and uniqueness
   - heat equation: no negative exponents
   - cardinals: values undetermined
   - weak arithmetic: not provably total
   - Hadamard powers, Löwner–Heinz: positivity
   - fractional Laplacian: locality
7. **Some keep the power and product laws but drop the sum law.** Adams
   operations, conjugation. "Power maps" with no additive exponent.
8. **The law can move into the base.** Sym, Λ and `!` satisfy
   `F(V ⊕ W) ≅ F(V) ⊗ F(W)`. They are exponentials with no exponent.
9. **The exponent's world is often different from the base's.** ℤ/(p−1) vs F_p;
   Lie algebra vs Lie group; ℤ[G] vs a G-module; tangent space vs manifold;
   a variety as exponent of a power series.

---

## 6. A possible article shape

**Hook options.** A child's question ("what is 2 to the half?"); `i^i` is a real
number; `2^ω = ω` but `2^ℵ₀ > ℵ₀`.

**Spine: the ladder.** Each rung: a new kind of exponent → a new demand on the
base → which law or property breaks.

1. Counting exponents → base needs a multiplication. Strings and matrices
   already work. First break: `(AB)^2 ≠ A²B²`.
2. Zero → base needs a "do nothing" element. `0^0`.
3. Negative → base needs undo. Fails for 0, singular matrices, strings.
4. Fractions → base needs roots and a choice of root. `(-8)^(2/6)`.
5. Reals → base needs limits. `2^π` by approximation.
6. **The turn:** fix the base at e, let the exponent be anything you can add and
   multiply. Rotations (`e^(iπ) = −1`), matrices, "exponentiating a derivative
   is a shift". First correction term: BCH.
7. Sets: `A^B` = functions. `0^0 = 1`, power sets, currying. Infinite sizes.
8. **Payoff: cryptography.** `g^x mod p`, exponent mod p−1: base and exponent
   visibly live in different worlds. Square-and-multiply uses the laws; the
   discrete log is the hard way back. (The author's own field.)
9. Close: the symbol is shorthand for a relationship between an adding world
   and a multiplying world; everything else is negotiable.

**Possible closing table** (rung / what the base needs / example / what breaks):

| exponent | base needs | example | what breaks |
|---|---|---|---|
| 1, 2, 3, … | associative multiplication | strings, matrices | product law |
| 0 | identity | `a^0 = 1` | — |
| negative | inverses | `2^-1` | fails for 0 |
| fractions | roots, a choice | `4^(1/2)` | power law: `(-8)^(2/6)` |
| reals | limits | `2^π` | — |
| anything (base e) | add, multiply, limits | `e^(iπ)`, `e^A` | sum law: `e^(A+B)` |
| sets | — (counting) | `2^S` | — |
| integers mod p−1 | a group mod p | `g^x mod p` | — |

**Demo ideas (Rust → wasm).**

- Drag θ, watch `e^(iθ)` walk the circle; `e^(a+ib)` as a spiral.
- All candidate roots of a negative number on the circle: where the
  `(-8)^(2/6)` ambiguity comes from.
- Count all functions between two small sets; compare with `|A|^|B|`.
- Square-and-multiply step-through vs naive repetition.
- `e^(tA)` acting on a point cloud as t slides (rotation, shear, spiral).
- `e^(sA) e^(tB)` vs `e^(sA + tB)` for non-commuting A, B: the BCH gap,
  visible.

---

## 7. Open questions for the author

- Audience: general public, or programmers/engineers? Decides whether currying
  and crypto are hooks or digressions.
- One long post or a short series (numbers → `e^x` → sets/crypto/"what breaks")?
- How much notation? Show the series for `e^x`, or describe it in words?
- Is crypto the climax or a side trip?
- Is the "which property breaks" frame the spine, or a closing section?
- Which 8–10 entries make the cut? Candidates beyond the ladder: `i^i`,
  ordinal vs cardinal, heat equation (no negative exponents), MGFs
  (independence as commutativity), linear logic (exponential with only the sum
  law), fractional iterates.

---

## 8. Verification

**Checked by the research pass** (corrections merged): Mal'cev; SL(2,ℝ)
non-surjectivity; Church-numeral order; `!(A&B) ≅ !A ⊗ !B`; `i^i`;
ordinal `2^ω = ω`; Kneser 1950; Shitov 2019; Maslov limit; Artin–Hasse
coefficients; no exp on F_p; p-adic conditions; Seeley, Ray–Singer, Easton
citations and statements; matrix principal log; Doléans-Dade; nimbers;
Tarski/Wilkie. Most of these came from standard references the pass did not
re-fetch; spot-check any you quote.

**Not yet checked** (mostly the "what it keeps" claims):

- Power-structure axioms include the power law.
- Artin–Hasse fails the sum law.
- Yor's formula `E(X)E(Y) = E(X + Y + [X,Y])`.
- Wick product scalar factor.
- Löwner–Heinz range s ∈ [0,1].
- RL fractional derivatives fail the sum law; RL integrals keep it.
- Operator geometric mean along geodesics.
- Tambara / norm axioms as exponent laws.
- `IΔ₀` doesn't prove exp total.
- Steenrod: Cartan formula makes the total square multiplicative.
- Jackson q-exp law under `yx = qxy`; Freifeld/Koppell attribution;
  Paulsen–Cowgill uniqueness.

**Small facts to state carefully in prose:**

- `(-8)^(2/6)`: depends on convention (reduce the fraction first or not); say
  which.
- `e^(A+B) = e^A e^B` when AB = BA: sufficient, not necessary.
- Square-and-multiply: at most 2⌊log₂ x⌋ multiplications.

## 9. References

- Knuth, "Two Notes on Notation" (1992) — `0^0`, notation.
- 3Blue1Brown: "What is Euler's formula actually saying?"; "How (and why) to
  raise e to the power of a matrix".
- Needham, *Visual Complex Analysis*.
- Wikipedia, "Exponentiation" (generalizations section) — coverage check.
- Higham, *Functions of Matrices* — matrix powers and logs.
- Robert, *A Course in p-adic Analysis* (GTM 198) — p-adic exponents.
- Jech, *Set Theory* — cardinal and ordinal exponentiation.
- Seeley (1967); Ray–Singer (1971) — complex powers, zeta determinants.
- Sato, *Lévy Processes and Infinitely Divisible Distributions*.
- Protter, *Stochastic Integration and Differential Equations*.
- Bhatia, *Positive Definite Matrices*.
- Gusein-Zade, Luengo, Melle-Hernández (2004), arXiv:math/0407204.
- Lyndon, "Groups with parametric exponents" (1960).
- HoTT Book §1.4; Girard, "Linear logic" (1987).
