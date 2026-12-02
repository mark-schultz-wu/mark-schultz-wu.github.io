# Map: ways people generalize exponentiation

Companion to `what-can-you-exponentiate-notes.md`. Goal: be comprehensive first,
cut for the audience later. Each entry: what the base is, what the exponent is,
and the mechanism that makes it work.

## Organizing idea: five mechanisms

Almost every generalization below uses one (or more) of these:

1. **Iterate.** `a^n` = do the operation `n` times. Needs: an associative (or at
   least power-associative) operation.
   Exponent: counting numbers, extended to integers with inverses.
2. **Solve for it.** Define `a^(1/n)` (or `a^t`) as whatever satisfies the rules
   (`(a^(1/n))^n = a`, or `a^(s+t) = a^s a^t` for all real s, t). Raises
   existence and uniqueness questions.
3. **The series / the flow.** `exp(x) = Σ x^n/n!`, or the value at t = 1 of the
   solution of `y'(t) = x·y(t)`, `y(0) = 1` (in general `y(t) = e^(tx)`). Needs: addition, multiplication, division by n!, limits. The
   exponent becomes the interesting object; the base is fixed at `e`.
4. **Transport by log.** `a^b := exp(b · log a)`. Inherits every problem of `log`
   (branches, non-uniqueness, non-commutativity).
5. **Functions / hom-objects.** `A^B` := "all maps from B to A". Exponent and base
   are the same kind of object. The exponent rules become structural facts
   (currying).

A sixth, looser one: **spectral / functional calculus** — for an operator, define
`f(A)` for any function `f` by applying `f` to the eigenvalues (or the symbol).
`A^s` is the case `f(λ) = λ^s`.

---

## 1. Iteration in algebraic structures

- **Monoids / semigroups.** `a^n` for n ≥ 1 (≥ 0 with identity). Strings, function
  composition, matrices, Rubik's cube moves. Works without commutativity.
- **Groups.** `g^n` for n ∈ ℤ. Exponent effectively lives in ℤ/ord(g).
  Fermat/Euler/Lagrange: exponents mod the group order.
- **Additive notation.** Same thing written `n·x` (scalar multiplication in an
  abelian group / ℤ-module; `[n]P` on elliptic curves). Exponentiation and
  multiplication are the same operation in two notations.
- **Exponentiation by squaring / addition chains.** Algorithmic side: `O(log n)`
  operations in any monoid. Matrix powers for Fibonacci; modular exponentiation.
- **Profinite exponents.** In a profinite group, `g^x` for `x ∈ Ẑ`. In a pro-p
  group, `g^x` for `x ∈ ℤ_p` (p-adic integer exponents).
- **Rational exponents in groups.** Uniquely divisible groups have unique roots.
  Mal'cev completion: torsion-free nilpotent groups embed in groups with
  rational powers `g^(p/q)` (their uniquely divisible ℚ-completion; for finitely
  generated groups, a lattice in a simply connected nilpotent Lie group —
  Mal'cev 1949). Related: the Lazard correspondence (finite p-groups of class
  < p ↔ Lie rings, via truncated BCH); P. Hall's binomial rings as exponents in
  nilpotent groups.
- **Exponential groups / A-groups.** Groups where a whole ring A acts as
  exponents, subject to the exponent axioms. Example: the free group with
  polynomial exponents `F^(ℤ[t])`, used to solve equations over free groups.
  (Lyndon, "Groups with parametric exponents", Trans. AMS 96, 1960;
  Myasnikov–Remeslennikov, IJAC 1996.)
- **Real exponents via one-parameter subgroups.** `g^t` for real t when g sits on
  a homomorphism ℝ → G (lies on a flow). Not every element does, and the choice
  may not be unique.
- **Group-ring exponents.** For a G-module M: `x^(a + bσ) = x^a · (σx)^b`.
  The exponent is an element of ℤ[G]. Standard in Iwasawa theory /
  Stickelberger. Also class-group actions in isogeny crypto (CSIDH writes the
  group element acting on a curve).
- **Conjugation as exponent.** `g^h = h⁻¹gh` in group theory; right actions
  written `x^g`; Galois action `x^σ`. Exponent rules hold as action rules:
  `(x^g)^h = x^(gh)`.
- **Frobenius.** In a commutative ring of characteristic p, `x ↦ x^p` is a ring homomorphism:
  `(a+b)^p = a^p + b^p` ("freshman's dream" is true).
- **Power maps on groups / rings.** `x ↦ x^n` as a map; its kernel and image
  (roots of unity, squares mod p, quadratic residues).
- **Powers of ideals, modules, objects.** `I^n` (ideals), symbolic powers;
  tensor powers `V^⊗n`, symmetric powers `Sym^n V`, exterior powers `Λ^n V`;
  Cartesian powers `X^n`; line bundle powers `L^⊗n`, and roots of line bundles
  (on a Riemann surface, square roots of the canonical bundle K = spin
  structures / theta characteristics — Atiyah 1971; not a general fact about
  spin structures).
- **Power structures on the Grothendieck ring of varieties.**
  `(1 + Σ a_i t^i)^[X]`: the exponent is (the class of) a variety, built from
  symmetric products. Example: the Hilbert-scheme generating series of X is the
  one for a point of affine space raised to the power [X].
  (Gusein-Zade, Luengo, Melle-Hernández, MRL 11, 2004; arXiv:math/0407204.)
- **Monomials with lattice exponents (toric geometry).** `x^m` for `m ∈ ℤ^n` or
  in a cone; `x^(m+m') = x^m x^m'`. Varieties are built from semigroups of
  exponents. (Cox–Little–Schenck, *Toric Varieties*, ch. 1.)
- **Chern character.** `ch(L) = e^(c₁(L))`, `ch(E) = tr exp(F/2πi)`. exp turns
  K-theory (⊕, ⊗) into rational cohomology (+, ·): literally the
  additive-to-multiplicative map between rings. (Milnor–Stasheff App. C;
  Atiyah, *K-Theory*.)
- **Interpolating to non-integer "n".** Deligne categories Rep(S_t): "the
  representation theory of S_n" for complex t. Tensor-power-like constructions
  with non-integer exponent.
- **Power-associative algebras.** Octonions: not associative, but `x^n` is
  still well defined. Shows the exact condition iteration needs.
- **λ-rings / Adams operations.** `ψ^k` generalizes "k-th power" to K-theory and
  representation rings; on a line bundle it is literally `L^k`.
- **Power operations in cohomology.** Steenrod squares / reduced powers. The
  name comes from the cup-product square `x ↦ x²`. (Advanced; footnote at most.)
- **Formal groups.** `[n](x)` = multiplication-by-n power series; formal group
  exponential and logarithm identify a commutative one-dimensional formal group
  with ordinary addition over any ℚ-algebra. Over ℤ_(p) the log need not be
  integral, and that failure is where heights come from (Hazewinkel, *Formal
  Groups*, §1.6).
- **Graph powers.** `G^k` (connect vertices within distance k). Mostly a
  notational cousin.

## 2. Numbers: extending the exponent

- **ℕ → ℤ → ℚ → ℝ exponents** for positive real bases. The school ladder.
- **Negative bases with rational exponents.** Ambiguity: `(-8)^(1/3)` vs
  `(-8)^(2/6)`. Convention-dependent.
- **Complex exponents and bases.** `a^b = exp(b log a)`, multivalued; branches,
  principal value, Riemann surfaces. `i^i = e^(-π/2 - 2πk)`.
- **`0^0`.** 1 in combinatorics / algebra / power series; left undefined as a
  limit form in analysis.
- **Exponential fields (abstract).** A field with a homomorphism
  `(K,+) → (K^×,·)`. Tarski's decidability problem for ℝ_exp is **still open**.
  Wilkie (JAMS 9, 1996) proved model completeness and o-minimality;
  Macintyre–Wilkie (1996) proved decidability *conditional on* Schanuel's
  conjecture. Zilber's pseudo-exponentiation.
- **Surreal numbers.** Gonshor's exponential; `ω^x` gives the normal form.
  Ordinal-style and real-style exponentials coexist.
- **Hahn / Puiseux / Levi-Civita series.** `t^γ` with γ rational, real, or in
  any ordered abelian group. Formal variable as base, exponents from an ordered
  group. Precursor of transseries. (Hahn 1907; Kedlaya, Proc. AMS 129, 2001.)
- **Transseries.** Formal series closed under exp and log (Écalle, van der
  Hoeven). Exponentials stacked inside exponentials, as formal objects.
- **Ordinal exponentiation.** `α^β` by transfinite recursion. `2^ω = ω`. Not
  commutative-friendly: `(α·β)^γ ≠ α^γ·β^γ` in general.
- **Cardinal exponentiation.** `κ^λ` = size of functions λ → κ. `2^ℵ₀ = |ℝ|`;
  CH. Easton (1970): assuming GCH in the ground model, for any class function F
  on *regular* cardinals that is non-decreasing with cf F(κ) > κ (König), some
  cofinality-preserving forcing extension has `2^κ = F(κ)` for all regular κ.
  Singular cardinals are different: Silver's theorem (GCH below a singular of
  uncountable cofinality implies it there), Shelah's pcf bounds (e.g.
  `2^(ℵ_ω) < ℵ_(ω₄)` if ℵ_ω is a strong limit). (Jech, *Set Theory*, Thm 15.18,
  ch. 24.)
- **Nimbers.** The nimbers below `2^(2^n)` *are* the field F_(2^(2^n)). All
  ordinals under nim operations form an algebraically closed proper-class field
  of characteristic 2; the algebraic closure of F₂ is the nimbers below
  `ω^(ω^ω)`. (Conway, *ONAG* ch. 6; Lenstra 1978.)
- **Finite fields.** `x ↦ g^x` is an isomorphism ℤ/(q−1) → F_q^×. No nontrivial
  exponential homomorphism `(F_p,+) → (F_p^×,·)` exists (orders p vs p−1).
- **p-adic exponential.** `exp(x)` converges only for `v_p(x) > 1/(p−1)`.
  Two different definitions of `a^x` for `x ∈ ℤ_p`:
  - Binomial: `a^x := Σ C(x,n)(a−1)^n`, defined when `a ≡ 1 mod p` (any odd a
    when p = 2).
  - `exp(x · log a)`: needs `a ≡ 1 mod p` for odd p, `a ≡ 1 mod 4` for p = 2.
  They genuinely differ: `log₂(−1) = 0`, so `exp(x log(−1)) = 1`, but
  `(−1)^x = ±1` by parity. For units not ≡ 1 mod p, `x ↦ a^x` is not continuous
  on ℤ_p (`a^(p^k) → ω(a)`, the Teichmüller lift). Iwasawa logarithm.
  (Robert, GTM 198, §V.4; Gouvêa, *p-adic Numbers*, §4.5.)
- **Artin–Hasse exponential.** Variant of exp with p-integral coefficients;
  truncated exponentials in characteristic p.
- **Binomial rings.** Rings where `(α choose n)` makes sense; defines
  `(1+x)^α` for any α in the ring. Binomial series as exponentiation.
- **Divided powers.** Formal `x^n/n!` without being able to divide by n!.
  PD-structures (crystalline cohomology).
- **Complex powers of Dirichlet series / arithmetic functions.** `ζ(s)^z` for
  complex z gives generalized divisor functions `d_z(n)`; more generally
  `f^(*z)` under Dirichlet convolution when f(1) = 1. Selberg–Delange method.
  (Tenenbaum, *Intro. to Analytic and Probabilistic Number Theory*, II.5.)
- **Quasicharacters `|x|^s` on ideles (Tate's thesis).** Complex exponent on an
  adelic norm. Close to the "characters" entry; useful only for an L-function
  thread.
- **Dual numbers.** `exp(a + bε) = e^a(1 + bε)` with ε² = 0. Forward-mode
  automatic differentiation.
- **Split-complex numbers.** `exp(jφ)` = hyperbolic rotation (Lorentz boost).
- **Quaternions / Clifford algebras.** `exp(θu) = cos θ + u sin θ` for a unit
  pure quaternion u; acting by conjugation `v ↦ q v q⁻¹` it rotates by **2θ**
  about u. That is why rotors carry a half-angle: `exp(−Bθ/2)` rotates by θ.
- **Tropical semiring.** `x^n` becomes `n·x`; exponentiation turns into
  ordinary multiplication. Maslov dequantization:
  `max(a,b) = lim h·log(e^(a/h) + e^(b/h))`.
- **q-analogs.** Jackson q-exponentials `e_q(x)`, q-numbers `[n]_q`. Exponent
  law for non-commuting variables: `e_q(x+y) = e_q(x) e_q(y)` when `yx = qxy`
  (Schützenberger 1953; Kac–Cheung, *Quantum Calculus*) — unverified.
- **Tsallis q-exponential** `[1 + (1−q)x]^(1/(1−q))` in statistics. Unrelated to
  Jackson's `e_q` despite the name.
- **Falling / rising factorial powers.** `x^(n falling) = x(x−1)…(x−n+1)`: the
  "power" of the calculus of finite differences. Umbral calculus, Pochhammer.

## 3. The exponential function on structures (series / flows)

- **Matrices.** `e^A`; solves `x' = Ax`. `e^(A+B) = e^A e^B` when AB = BA;
  in general fails.
- **Baker–Campbell–Hausdorff / Zassenhaus.** The correction terms for
  non-commuting exponents.
- **Banach algebras.** exp converges in any complete normed algebra.
  Holomorphic functional calculus.
- **Lie algebra → Lie group.** `exp: 𝔤 → G`. Rotations (SO(3) from so(3)),
  unitary groups. Not always surjective (e.g. SL(2,ℝ)). One-parameter subgroups.
- **Infinite-dimensional Lie groups.** Diffeomorphism groups: exp exists but
  is not locally surjective (Freifeld 1968, Koppell 1970 for Diff(S¹); survey:
  Milnor, Les Houches 1984 — attribution unverified). Shows the limits of the
  picture.
- **Formal / algebraic versions.** Exp of nilpotent elements (finite sum) in
  any ℚ-algebra; exp of a locally nilpotent derivation = automorphism;
  Hasse–Schmidt derivations in characteristic p.
- **Flows of vector fields.** `exp(tX)` = flow along vector field X.
  "Exponentiating" infinitesimal symmetries to finite ones. Lie series.
- **Shift operator.** `e^(h·d/dx) f(x) = f(x + h)` (Taylor's theorem as
  exponentiation).
- **Riemannian / affine exponential map.** `exp_p(v)` = follow the geodesic from p
  in direction v for unit time. Agrees with the Lie exp for bi-invariant
  metrics. Used in optimization on manifolds, robotics, statistics on shapes.
- **Operator semigroups.** `e^(tA)` for unbounded A: heat semigroup `e^(tΔ)`,
  Schrödinger evolution `e^(−itH)`. Hille–Yosida, Stone's theorem.
- **Time-ordered / path-ordered exponential.** Dyson series, product integrals
  (Volterra), Magnus expansion. Holonomy / Wilson loops = path-ordered exp of a
  connection.
- **Path signatures.** Chen's iterated integrals; the signature of a path is a
  group-like element of the tensor algebra, `exp` of a Lie series. Rough paths.
- **Stochastic (Doléans-Dade) exponential.** Solves `dZ = Z dX`; for a
  continuous semimartingale with X₀ = 0, `Z = exp(X − ½[X])` (with jumps, an
  extra factor `∏(1+ΔX_s)e^(−ΔX_s)`; Protter Thm II.37). The Itô correction is the visible "price" of exponentiating
  something rough. Geometric Brownian motion / Black–Scholes.
- **Wick exponential and Gaussian multiplicative chaos.** `:e^(γφ):` for a
  field φ that is too rough to have pointwise values. Needs renormalization
  (Kahane). Liouville quantum gravity.
- **Grassmann exponentials.** `exp(θη) = 1 + θη` for anticommuting θ, η: the
  series truncates. Gaussian integrals of these give Pfaffians and determinants
  (fermion path integrals). (Berezin; Zinn-Justin ch. 1.)
- **Gibbs states, path integrals.** `e^(−βH)`, `e^(iS/ħ)`. Physics uses exp of
  operators and functionals all the time.
- **Quantum gates.** `e^(−iHt)` (Hamiltonian simulation); fractional gates
  `X^t`, √NOT. Accessible example of fractional powers of operators.
- **Moment generating functions.** `E[e^(tX)]`; cumulants = log. Exponential
  families.
- **Exponential formula (combinatorics).** EGF of all structures =
  exp(EGF of connected ones). Species exponential; plethystic exponential for
  unlabeled structures. Physics version: linked-cluster theorem, "all Feynman
  diagrams = exp(connected diagrams)" (Zinn-Justin ch. 6).
- **Characters / exponential sums.** `e(x) = e^(2πix)`, additive characters,
  Gauss sums. exp as the map ℝ → circle.

## 4. Fractional and complex powers of operators (functional calculus)

- **Matrix powers `A^t`, `A^B`.** Via eigenvalues or `exp(t log A)`; needs a log
  (no eigenvalues on the negative real axis for the principal branch). `A^B` is
  ambiguous when A, B don't commute (`e^(B log A)` vs `e^(log A · B)`).
  Principal log needs no eigenvalues on the closed negative real axis ℝ_≤0
  (including 0) — Higham, *Functions of Matrices*, Thm 1.31.
- **Operator geometric mean.** `A #_t B = A^(1/2) (A^(−1/2) B A^(−1/2))^t A^(1/2)`.
  A way around the non-commutative `A^B` problem: interpolate from A to B along a
  geodesic of positive matrices. (Bhatia, *Positive Definite Matrices*, ch. 4–6.)
- **Hadamard (entrywise) powers.** `A^(∘α)`: apply `x ↦ x^α` to each entry of a
  nonnegative matrix. Does positive-semidefiniteness survive? For all n×n PSD
  matrices with nonnegative entries: exactly when α ∈ ℕ or α ≥ n−2
  (FitzGerald–Horn 1977).
- **Spectral theorem / Borel functional calculus.** `A^s` for any positive
  self-adjoint operator.
- **Fractional powers of generators.** Balakrishnan, Kato. Fractional Laplacian
  `(−Δ)^s`; anomalous diffusion, Lévy flights.
- **Pseudodifferential operators.** Complex powers of elliptic operators
  (Seeley, "Complex powers of an elliptic operator", Proc. Sympos. Pure Math. 10,
  1967): principal symbol of `A^s` is `σ_m(A)(x,ξ)^s`, homogeneous of degree ms
  (`|ξ|^(ms)` only for Laplace-type A). Needs a ray of minimal growth (Agmon
  cut) to fix the branch. Gives zeta functions `ζ_A(s) = Tr A^(−s)`;
  zeta-regularized determinants and analytic torsion (Ray–Singer, Adv. Math. 7,
  1971).
  The pseudodifferential calculus is closed under these powers — that's
  part of why it exists.
- **Fourier multipliers.** `(1 − Δ)^(s/2)` → Sobolev / Bessel-potential spaces
  of fractional order.
- **Fractional calculus.** `(d/dx)^α`: Riemann–Liouville, Caputo, Grünwald–Letnikov.
  Non-unique; different definitions disagree.
- **Fractional Fourier transform.** `F^α`, rotation in time–frequency plane.
  F has order 4, so `F^α` interpolates between identity, F, flip, F⁻¹.

## 5. Iterating functions (exponent = number of compositions)

- **Integer iterates.** `f^n = f∘…∘f`; `f^(−1)` = inverse function.
- **Fractional iterates / functional roots.** `g` with `g∘g = f`. Abel's equation,
  Schröder's equation, Koenigs linearization. Kneser (1950): real-analytic
  `g` with `g(g(x)) = e^x` ("half-exponential").
- **Continuous iteration / embedding in a flow.** When does `f` have iterates
  `f^t` for all real t? Same question as "does g lie on a one-parameter subgroup".
- **Hyperoperations.** Tetration (`ⁿa`), Knuth up-arrows, Ackermann, Conway
  chains. Extending tetration to real heights is a fractional-iteration problem.
  Kneser's 1950 construction gives a real-analytic tetration; Paulsen–Cowgill
  (Adv. Comput. Math., 2017) proved uniqueness under natural conditions —
  unverified.

## 5½. Probability: powers of distributions

- **Convolution powers / infinite divisibility.** Base: a probability law μ.
  Exponent: real t > 0. Mechanism: raise the characteristic function to the
  power t. `μ^(*t)` exists for all t exactly when μ is infinitely divisible
  (Lévy–Khintchine); Lévy processes are the matching flows. Probabilistic
  version of "does g lie on a one-parameter subgroup". (Sato, *Lévy Processes*,
  ch. 2.)
- **Free convolution powers.** For *every* compactly supported μ, `μ^(⊞t)` exists
  for all real t ≥ 1 (Nica–Speicher 1996): `R_(μ^⊞t) = t·R_μ`, realized by
  compressing with a free projection of trace 1/t. Sharp contrast with the
  classical case.

## 6. Exponentials as function spaces (sets, types, categories, logic)

- **Sets.** `A^B` = functions B → A; `|A^B| = |A|^|B|`; `2^S` ≅ power set.
- **Type theory / programming.** Function type `B → A` is the exponential.
  Currying = `(A^B)^C ≅ A^(B×C)`. Algebraic data types: `A^(B+C) ≅ A^B × A^C`
  (a function on a sum type = a pair of functions).
- **Church numerals.** Exponentiation is application: `n m` computes `m^n`.
- **Cartesian closed categories.** Exponential object `A^B` with
  `Hom(C×B, A) ≅ Hom(C, A^B)`. Toposes: power objects `Ω^A`.
- **Dependent products** `Π_(b:B) A(b)`: an exponent whose base varies over the
  exponent's points; `A^B` becomes `∏_b A_b`. Categorically, right adjoint to
  pullback (locally cartesian closed categories). (HoTT Book §1.4.)
- **Norms / multiplicative induction.** `N_H^G X` ≈ `X^(∧ G/H)`: the exponent is
  a finite G-set; Tambara functors axiomatize the exponent rules. Central in
  Hill–Hopkins–Ravenel (Kervaire invariant one). Footnote level.
- **Closed monoidal categories.** Internal hom (tensor–hom adjunction).
- **Topology.** Mapping spaces with the compact-open topology; exponential law
  holds for nice spaces (compactly generated). Loop spaces `ΩX`.
- **Heyting / Boolean algebras.** `b^a` = implication `a ⇒ b`. In Boolean logic
  `¬a ∨ b`. Exponent rules become logic rules.
- **Linear logic.** The modalities `!` and `?` are literally called
  "exponentials"; `!(A & B) ≅ !A ⊗ !B` — they turn the additive connective into
  the multiplicative one. Same job as `a^(b+c) = a^b a^c`.
- **Graph exponentials.** `G^H` in the category of graphs; Hedetniemi's
  conjecture (refuted by Shitov, 2019) is a statement about them.
- **Combinatorial species.** Exponential of a species = sets of structures.
- **Arithmetic / logic.** Exponentiation is definable in Peano arithmetic
  (Gödel); weak arithmetics with/without totality of exp (`IΔ₀ + exp`).

## 7. Notational lookalikes (superscripts that aren't exponentiation)

Useful as a sidebar on "why `^` is overloaded".

- `f^(n)` = n-th derivative; `f^(−1)` = inverse vs `sin² x` = `(sin x)²`.
- Upper indices in tensor notation (`v^i`): labels, not powers.
- "Exponent of a group" = lcm of element orders (a number, not an operation).
- `x^g` for group actions (does obey exponent rules — borderline lookalike).
- Kleene star `a* = Σ aⁿ`: a sum of powers, but the *geometric* series
  `1/(1−a)`, not exp. Useful contrast.

---

## Cross-cutting observations (possible article threads)

- **What's needed from the base grows with the exponent**: associativity →
  identity → inverses → roots → limits → (for exp) addition and scalars.
- **Same rule, different job.** `a^(b+c) = a^b a^c` appears as: Lie exp, group
  homomorphisms ℤ → G, currying/sum types, linear-logic exponentials,
  characters ℝ → circle. It is the shared thread.
- **Where rules break**: non-commutativity (BCH, `A^B`), multivaluedness (log
  branches, roots), roughness (Itô, Wick renormalization), non-surjective exp
  (SL(2,ℝ), diffeomorphisms), non-unique fractional iterates/derivatives.
- **The exponent's world is often different from the base's**: ℤ/(p−1) vs F_p,
  Lie algebra vs Lie group, ℤ[G] vs a G-module, tangent space vs manifold.

## Verification status (research pass, 2026-11-14)

~140 claims checked; corrections merged above. Confirmed as written: Mal'cev,
SL(2,ℝ) non-surjectivity (`diag(−2,−1/2)`; every element with trace < −2 is
outside the image), Church-numeral order, `!(A&B) ≅ !A ⊗ !B` (Girard 1987),
`i^i`, ordinal `2^ω = ω`, Kneser 1950, Shitov 2019, Maslov limit, Artin–Hasse,
no exponential `F_p → F_p^×`.

Still marked unverified in the text: q-exponential law for `yx = qxy`,
Freifeld/Koppell attribution, Paulsen–Cowgill uniqueness. Most corrections came
from standard references the agent didn't re-fetch; spot-check any you quote.
