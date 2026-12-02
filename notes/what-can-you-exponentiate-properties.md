# Classification: which properties of exponentiation does each generalization keep?

Companion to `what-can-you-exponentiate-map.md`. First draft, from memory, not
yet checked against sources. Rows I am less sure of are marked "?" in the notes.

## The properties

**Algebraic laws** (for `a^b`, base `a`, exponent `b`):

- **P0 Normalization.** `a^0 = 1`, `a^1 = a`. For `exp`: `exp(0) = 1`, and to
  first order `exp(x) ≈ 1 + x`.
- **P1 Sum law.** `a^(b+c) = a^b · a^c`. Turns the exponent's addition into the
  base's multiplication. This is the central property.
- **P2 Power-of-power law.** `(a^b)^c = a^(b·c)`. Turns the exponent's
  multiplication into repeating the power.
- **P3 Product law.** `(a·b)^c = a^c · b^c`. The power map `a ↦ a^c` respects
  the base's multiplication. Needs the base to be (locally) commutative.

**Well-behavedness:**

- **P4 Single-valued.** There is exactly one answer, with no choice of branch, root or
  convention.
- **P5 Total.** It is defined for every base and exponent in the intended domain.
- **P6 Invertible (log).** You can recover the exponent from the result. This splits into
  *surjective* (every base element is a power, or is `exp` of something) and *injective*
  (no two exponents give the same result).
- **P7 Continuous / flow.** The result varies continuously in the exponent. For
  `exp`: `d/dt e^(tx) = x·e^(tx)`, so `t ↦ e^(tx)` is a flow.
- **P8 Order.** Positivity and monotonicity. For example `a > 1, b < c ⇒ a^b < a^c`, or
  "powers of positive things are positive".
- **P9 Naturality.** Structure-preserving maps commute with it:
  `φ(a^b) = φ(a)^b`, or `φ(exp X) = exp(dφ X)` for Lie groups. Almost
  everything has this property. That is why one notation can serve so many settings.

**Legend:**

- ✓ = holds.
- ✓\* = holds under the condition in the notes.
- ≅ = holds up to natural isomorphism, not equality.
- ✗ = fails in general.
- – = not meaningful here.
- ~ = holds with a correction term.

---

## 1. Iteration in algebraic structures

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Monoids | ✓\* | ✓ | ✓ | ✓\* | ✓ | ✓ | ✗ | – | P0 needs an identity. P3 needs `ab = ba`. |
| Groups (`g^n`, n ∈ ℤ) | ✓ | ✓ | ✓ | ✓\* | ✓ | ✓ | ✗ | – | The exponent is only determined mod ord(g). |
| Additive notation `n·x` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | – | Abelian, so P3 is free. |
| Square-and-multiply | | | | | | | | | Not a new operation: an *algorithm that runs on P1 + P2*. |
| Profinite / p-adic exponents in groups | ✓ | ✓ | ✓ | ✓\* | ✓ | ✓ | ✗ | ✓ | Defined by continuity, so P7 is built in. |
| Rational powers (Mal'cev) | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | – | Unique roots are the hypothesis that buys P4. |
| One-parameter subgroups `g^t` | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | ✓ | Not every g lies on one. When g does, the subgroup can be non-unique. |
| Group-ring exponents `x^(a+bσ)` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | – | Exponents come from a ring, not from ℤ. |
| Conjugation `g^h` | ✓ | – | ✓ | ✓ | ✓ | ✓ | – | – | Exponents can be multiplied (`x^(gh) = (x^g)^h`) but not added. P2 and P3 hold with no P1. |
| Frobenius `x^p` | – | – | – | ✓ | ✓ | ✓ | ✗\* | – | A single power map with the extra property `(a+b)^p = a^p + b^p`. Bijective on finite fields. |
| Ideal powers `I^n` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | |
| Symbolic powers `I^(n)` | ✓ | ~ | ~ | ✗ | ✓ | ✓ | – | – | Only containment holds: `I^(m) I^(n) ⊆ I^(m+n)`. The law weakens to an inequality. |
| Tensor / Cartesian powers | ≅ | ≅ | ≅ | ≅ | ✓ | ✓ | – | – | |
| Sym^n, Λ^n | – | ✗ | ✗ | ✗ | ✓ | ✓ | – | – | Fail as powers. But **Sym itself is exponential-like**: `Sym(V⊕W) ≅ Sym V ⊗ Sym W`. The law moves from the exponent to the base. |
| Line bundles `L^n` | ≅ | ≅ | ≅ | ≅ | ✓ | ✓ | – | – | |
| Roots of line bundles | | | | | ✗ | ✗ | | | They exist only when the degree is divisible, and they are non-unique (a torsor under the n-torsion). |
| Power structures `A(t)^[X]` | ✓ | ✓ | ✓? | ✓ | ✓ | ✓ | – | – | The laws are the *axioms* of a power structure. P2 is in the Gusein-Zade et al. axioms, I think; check. |
| Toric monomials `x^m` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓\* | – | – | Negative m needs an invertible x (the torus). |
| Chern character | ✓ | ✓ | – | – | ✓ | ✓ | – | – | exp on nilpotent cohomology. It turns ⊕ into + and ⊗ into ·. Needs ℚ coefficients. |
| A-groups (Lyndon) | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | – | – | P1 and P2 are axioms. P3 holds only in a conjugation-compatible form. |
| Power-associative (octonions) | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | – | – | The minimal setting where P1 and P2 survive. |
| Deligne Rep(S_t) | | | | | | | | | Interpolates a *family* in t. It is not an operation with laws, so it does not fit this table. |
| Adams operations ψ^k | – | ✗ | ✓ | ✓ | ✓ | ✓ | – | – | Keeps P2 (`ψ^k ψ^l = ψ^(kl)`) and P3 (ring homomorphism), drops P1. On line bundles all three hold. |
| Steenrod operations | – | ✗ | ~ | ✓ | ✓ | ✓ | – | – | The total square is a ring homomorphism (Cartan formula), which is P3. Adem relations replace P2. ? |
| Formal groups `[n](x)` | ✓ | ~ | ✓ | ✓ | ✓ | ✓ | ✓\* | – | P1 holds with the group law F in place of +: `[m+n] = F([m],[n])`. The log exists over ℚ-algebras. |
| Graph powers | ✓ | ✓ | ✓ | – | ✓ | ✓ | – | – | Just iterating a reflexive relation. `(G^a)^b = G^(ab)` for distance powers. |

## 2. Numbers: extending the exponent

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Positive reals, real exponents | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **The reference row: everything holds.** P8 holds too. |
| Negative base, rational exponent | ✓ | ✓\* | ✗ | ✓\* | ✓\* | ✗ | ✗ | ✗ | Works only for odd denominators. P2 breaks when an even root is applied to a positive intermediate, as in `(-8)^(2/6)`. |
| Complex, principal value | ✓ | ✓ | ✗ | ✗ | ✓ | ✓\* | ✗ | ✓ | P1 holds for a fixed base (same Log). P2 fails: `((-1)^2)^(1/2) = 1 ≠ -1`. P3 fails: `((-1)(-1))^(1/2) = 1 ≠ i·i`. |
| Complex, multivalued | ✓ | ✓\* | ✗ | ✓\* | ✗ | ✓ | ✗ | – | The laws hold as set equalities or inclusions. You trade P4 for law-friendliness. |
| `0^0` | | | | | | | | ✗ | The value 1 is chosen so that P0 and P1 hold. `x^y` is discontinuous at (0,0). |
| Exponential fields | ✓ | ✓ | – | – | ✓ | ✓ | varies | – | P1 *is* the definition. Over ℝ, exp is a bijection onto the positives. Over ℂ it is not injective. |
| Surreals (Gonshor) | ✓ | ✓ | – | – | ✓ | ✓ | ✓ | – | Bijection onto the positive surreals. Order-preserving. |
| Hahn / Puiseux `t^γ` | ✓ | ✓ | ✓ | – | ✓ | ✓ | – | – | |
| Transseries | ✓ | ✓ | – | – | ✓ | ✓ | ✓ | – | Closed under exp and log. Ordered. |
| Ordinals | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✗ | ✓ | P3 fails: `(ω·2)^2 = ω^2·2 ≠ ω^2·4`. Continuous in the exponent (a normal function). |
| Cardinals | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | ✗ | **All three laws hold, but ZFC does not determine the values** (Easton). Not strictly monotone: `2^ℵ₀ = 3^ℵ₀ = ℵ₀^ℵ₀`. |
| Nimbers / finite fields `g^x` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | Exponents mod q−1. Bijective, so a discrete log exists, but it is hard to compute. |
| exp on F_p | | ✗ | | | | | | | No nontrivial homomorphism `(F_p,+) → F_p^×` exists. P1 is impossible. |
| p-adic exp | ✓ | ✓ | – | – | ✓ | ✗ | ✓ | ✓ | Defined only on a small disk. The log inverts it there. |
| p-adic `a^x` (binomial) | ✓ | ✓ | ✓ | ✓ | ✓\* | ✓\* | – | ✓ | Needs `a ≡ 1 mod p`. Disagrees with `exp(x log a)` at a = −1, p = 2. |
| Artin–Hasse | ✓ | ✗ | – | – | ✓ | ✓ | – | – | P1 fails. This is the price of integral coefficients. |
| Truncated exp (char p) | ✓ | ✓\* | – | – | ✓ | ✓\* | – | – | Needs low nilpotency, roughly `x^a y^b = 0` for a+b ≥ p. |
| Binomial rings `(1+x)^α` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | P1 is Vandermonde's identity. |
| Divided powers γ_n | ✓ | ~ | ~ | ~ | ✓ | ✓ | – | – | The laws hold with explicit combinatorial factors, e.g. `γ_m γ_n = C(m+n,m) γ_(m+n)`. |
| Dirichlet powers `f^(*z)`, `ζ^z` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓\* | – | ✓ | Needs f(1) = 1. |
| Tate `\|x\|^s` | ✓ | ✓ | – | ✓ | ✓ | ✓ | – | ✓ | |
| Dual numbers | ✓ | ✓ | – | – | ✓ | ✓ | ✓\* | ✓ | Log on a + bε for a > 0. |
| Split-complex | ✓ | ✓ | – | – | ✓ | ✓ | ✗ | ✓ | exp reaches only one "quadrant" (surjectivity fails). |
| Quaternions / rotors | ✓ | ✓\* | – | – | ✓ | ✓ | ✓/✗ | ✓ | P1 needs the same axis. Surjective onto H^×, not injective. |
| Tropical | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Trivially: powers become ordinary multiplication. |
| Jackson q-exp | ✓ | ✗/✓\* | – | – | ✓ | ✓\* | – | – | **P1 fails for commuting x, y. It holds when `yx = qxy`.** A twisted commutation rule restores the law. |
| Tsallis q-exp | ✓ | ~ | – | – | ✓ | ✗ | ✓ | ✓ | `e_q(x)e_q(y) = e_q(x + y + (1−q)xy)`: P1 with a deformed addition. |
| Falling factorials | ✓ | ✗ | ✗ | – | ✓ | ✓ | – | – | P1 fails, but the *binomial theorem* survives (Vandermonde). |

## 3. The exponential function on structures

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Matrices | ✓ | ✓\* | ✓\* | – | ✓ | ✓ | ✗ | ✓ | P1 needs AB = BA. P2 holds for integer powers. Surjective onto GL(n,ℂ), not onto GL(n,ℝ). P9: `e^(PAP⁻¹) = P e^A P⁻¹`. |
| BCH | | ~ | | | | ✓\* | | | P1 with a corrected sum: `e^A e^B = e^(A+B+½[A,B]+…)`. Converges near 0. |
| Banach algebras | ✓ | ✓\* | ✓\* | – | ✓ | ✓ | ✗ | ✓ | As for matrices. |
| Lie algebra → group | ✓ | ✓\* | ✓\* | – | ✓ | ✓ | ✗/local | ✓ | A local diffeomorphism near 0. Surjective for compact connected groups, not for SL(2,ℝ). P9 holds and is the key property. |
| Diffeomorphism groups | ✓ | ✓\* | | – | ✓ | ✓ | ✗ | ✓ | Not even locally surjective. |
| exp of a derivation | ✓ | ✓\* | | – | ✓ | ✓\* | | | Turns the Leibniz rule into multiplicativity: derivation ↦ automorphism. Needs local nilpotence. |
| Flows of vector fields | ✓ | ✓ | ✓ | – | ✓ | ✓\* | ✗ | ✓ | P1 in t for one field. Fails across non-commuting fields. P5 needs a complete field. |
| Shift `e^(h d/dx)` | ✓ | ✓ | ✓ | – | ✓ | ✓\* | ✓ | ✓ | P5 needs analytic functions. |
| Riemannian exp | ✓ | ✓\* | – | – | ✓ | ✓\* | ✓/✗ | ✓ | P1 holds only along one geodesic, since there is no group. Total and surjective iff complete (Hopf–Rinow). Injective only within the injectivity radius. P9 holds only for isometries. |
| Heat semigroup `e^(tΔ)` | ✓ | ✓ | ✓ | – | ✓ | ✗ | ✗ | ✓ | **Only t ≥ 0: the exponent can't be negative** (irreversibility). |
| Schrödinger `e^(−itH)` | ✓ | ✓ | ✓ | – | ✓ | ✓ | ✗ | ✓ | A full group (Stone). |
| Time-ordered exp | ✓ | ~ | – | – | ✓ | ✓ | ✗ | ✓ | P1 is replaced by concatenation of time intervals. Path-dependent. |
| Path signatures | ✓ | ~ | – | – | ✓ | ✓ | ✗ | ✓ | Chen: the signature of a concatenation is the product of the signatures. |
| Stochastic exp | ✓ | ~ | – | – | ✓ | ✓ | ✗ | – | Yor: `E(X)E(Y) = E(X + Y + [X,Y])`. P1 with a corrected sum. |
| Wick exp / GMC | ✓ | ~ | – | – | ✓ | ✗ | – | – | Products pick up a scalar factor `e^(E[φψ])`. GMC exists only for γ below a threshold. |
| Grassmann exp | ✓ | ✓\* | – | – | ✓ | ✓ | – | – | P1 holds for even (commuting) elements. The series is finite. |
| Gibbs / path integrals | ✓ | ✓\* | – | – | ✓ | ?/✗ | – | ✓ | Path integrals are not rigorously defined in general. |
| Fractional quantum gates `X^t` | ✓ | ✓ | ✓\* | ✗ | ✗ | ✓ | – | ✓ | Branch and phase conventions break P4. |
| Moment generating functions | ✓ | ✓\* | – | – | ✓ | ✗ | ✓\* | ✓ | **P1 needs independence: independence plays the role of commutativity.** The MGF may not exist (heavy tails); the characteristic function always exists. |
| Exponential formula / species | ✓ | ✓ | – | – | ✓ | ✓ | ✓ | – | |
| Characters `e(x)` | ✓ | ✓ | – | ✓ | ✓ | ✓ | ✗ | ✓ | Periodic, so not injective. |

## 4. Fractional and complex powers of operators

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Matrix `A^t` | ✓ | ✓ | ✗ | ✗ | ✗ | ✗ | – | ✓ | P1 holds with one log. P4 and P5 need a branch; the principal branch requires no eigenvalues in ℝ_≤0. |
| Matrix `A^B` | | ✗ | ✗ | ✗ | ✗ | | | | `e^(B log A)` and `e^(log A · B)` differ. |
| Positive operators `A^s` | ✓ | ✓ | ✓ | ✗ | ✓ | ✓ | ✓ | ✓ | **P8 only for s ∈ [0,1]** (Löwner–Heinz: A ≤ B ⇒ A^s ≤ B^s exactly for those s). |
| Fractional Laplacian | ✓ | ✓ | ✓ | – | ✓ | ✓ | – | ✓ | All laws hold, but a new property is lost: **locality**. Non-integer powers are nonlocal. |
| ΨDO complex powers | ✓ | ✓ | ✓\* | – | ✓\* | ✓\* | – | ✓ | P4 depends on the Agmon cut. Holomorphic in s. The trace exists only for Re s large, hence zeta continuation. |
| Fourier multipliers | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | ✓ | Commutative, so everything holds. |
| Fractional integrals (RL) | ✓ | ✓ | ✓ | – | ✓ | ✓ | – | ✓ | Semigroup property `I^a I^b = I^(a+b)`. |
| Fractional derivatives | ✓ | ✗ | ✗ | – | ✗ | ✓ | – | ✓ | `D^a D^b ≠ D^(a+b)` in general. Different definitions disagree. |
| Fractional Fourier `F^α` | ✓ | ✓ | ✓\* | – | ✓ | ✓ | ✗ | ✓ | P1 is the defining property. Exponents are taken mod 4. |
| Operator geometric mean | ✓ | ✓? | – | – | ✓ | ✓ | – | ✓ | Geodesic interpolation. P1 and P2 hold as reparametrization of the geodesic. ? |
| Hadamard powers | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | ✓ | **All laws hold, but positivity (P8) fails** except for α ∈ ℕ or α ≥ n−2. |

## 5. Iterating functions

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Integer iterates `f^n` | ✓ | ✓ | ✓ | ✗ | ✓ | ✓\* | – | – | Negative n needs f invertible. P3 fails: `(f∘g)^2 ≠ f^2∘g^2`. |
| Fractional iterates | ✓ | ✓\* | ✓\* | ✗ | ✗ | ✗ | – | – | They may not exist. When they do, there can be many. |
| Continuous iteration / flow | ✓ | ✓ | ✓ | ✗ | ✗ | ✗ | – | ✓ | |
| Tetration / hyperoperations | – | ✗ | ✗ | ✗ | ✓\* | ✓\* | – | ✗ | **All laws are gone**; only the recursion `^(n+1)a = a^(^n a)` remains. Kneser gives P4 and P7 under conditions. |

## 5½. Probability

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Convolution powers `μ^(*t)` | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | – | ✓ | Defined for all t only if μ is infinitely divisible. |
| Free convolution powers | ✓ | ✓ | ✓ | ✓ | ✓ | ✓\* | – | ✓ | Defined for t ≥ 1 for *every* compactly supported μ. Better totality than in the classical case. |

## 6. Exponentials as function spaces

| Entry | P0 | P1 | P2 | P3 | P4 | P5 | P6 log | P7 | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Sets, types, CCCs, graphs | ≅ | ≅ | ≅ | ≅ | ✓ | ✓ | – | – | **All laws, up to isomorphism.** P2 is currying. P1 is "functions on a sum type are pairs of functions". |
| Church numerals | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | |
| Closed monoidal (internal hom) | ≅ | ≅\* | ≅ | ✗ | ✓ | ✓ | – | – | **P3 fails because ⊗ is not the product.** For vector spaces, `Hom(C, A⊗B) ≇ Hom(C,A)⊗Hom(C,B)`. P1 needs coproducts. |
| Topological mapping spaces | ≅ | ≅ | ≅\* | ≅ | ✓ | ✓ | – | – | **P2 (currying) needs a nice category** (compactly generated or locally compact spaces). |
| Heyting / Boolean `b^a` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | – | – | All three laws are logic identities, e.g. `(a∨c ⇒ b) = (a⇒b) ∧ (c⇒b)`. |
| Linear logic `!` | ≅ | ≅ | – | – | ✓ | ✓ | – | – | `!⊤ ≅ 1`, `!(A&B) ≅ !A⊗!B`. Only P0 and P1: *the exponential defined by the sum law alone.* |
| Species exponential | ✓ | ✓ | – | – | ✓ | ✓ | – | – | `E(F+G) = E(F)·E(G)`. |
| Dependent products Π | ≅ | ≅ | ≅ | ≅ | ✓ | ✓ | – | – | |
| Norms `N_H^G` | ≅ | ≅ | ≅ | ≅ | ✓ | ✓ | – | – | The Tambara axioms encode the laws. ? |
| Exp in weak arithmetic | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ | – | – | **The laws are provable, but totality is not** (`IΔ₀` does not prove exp total). |

---

## Patterns (candidate article material)

1. **One row has everything: positive reals.** Every other generalization gives
   something up. The interesting question is *what* it gives up.

2. **P3 goes first.** P3 needs the base to commute, so it fails for matrices,
   ordinals, octonions, function iteration, internal homs and complex principal
   values. It is the most "optional" law.

3. **P1 is the one people keep.** Linear logic, exponential fields and the species
   exponential keep *only* P0 + P1, and they are still called exponentials.
   P1 is what makes something an exponential.

4. **When P1 breaks, it usually breaks in a structured way, with a corrected sum:**
   - BCH: `A + B + ½[A,B] + …`
   - Yor (stochastic): `X + Y + [X,Y]`
   - Tsallis: `x + y + (1−q)xy`
   - formal groups: `F(x,y)`
   - Wick: a scalar correction factor
   - divided powers: binomial factors
   - q-exp: P1 restored by a twisted commutation `yx = qxy`

   Physics and probability pay a correction term instead of giving the law up.

5. **"Commutativity" takes different forms.** The condition for P1 is commuting
   matrices, the same rotation axis, independent random variables, even
   Grassmann elements, or `yx = qxy`.

6. **Trade-offs between well-behavedness properties:**
   - Complex powers: choose single-valued (principal), lose P2 and P3. Or keep the laws as
     set equalities and lose P4.
   - Fractional iterates and roots: existence and uniqueness both fail.
   - Heat equation: the exponent can't go negative.
   - Cardinals: all the laws, but values undetermined.
   - Weak arithmetic: all the laws, but not provably total.
   - Hadamard powers / Löwner–Heinz: all the laws, but positivity (P8) fails.

7. **Some keep P2/P3 but drop P1.** Adams operations and conjugation `g^h`.
   These are "power maps" without the additive exponent.

8. **The law moves to the base.** Sym, Λ and `!` satisfy
   `F(V ⊕ W) ≅ F(V) ⊗ F(W)`. *They* are exponentials, with no exponent in sight.

## To verify

- Power-structure axioms include P2 (Gusein-Zade–Luengo–Melle-Hernández).
- Artin–Hasse fails P1 (I'm fairly sure; it relates to Witt vector addition).
- Yor's formula `E(X)E(Y) = E(X+Y+[X,Y])` for continuous semimartingales.
- Wick product factor for `:e^(aφ(x)): :e^(bφ(y)):`.
- Löwner–Heinz range s ∈ [0,1].
- RL fractional derivative composition failure; RL integral semigroup.
- Operator geometric mean reparametrization identity.
- Tambara / norm axioms as exponent laws.
- `IΔ₀` does not prove totality of exp (Parikh / standard).
- Steenrod entry: Cartan formula = total Sq is multiplicative.
