+++
title = "Private Key Lattice-based Encryption"
date = 2022-07-02
aliases = ["/lattices-for-programmers-pt2/"]
[taxonomies]
series = ["lattices-for-programmers"]
tags = ["lattices", "cryptography"]
[extra]
series_order = 2
+++
In the previous post, we discussed

1. how “Textbook RSA” (as presented in tutorials) is often not able to be executed for parameters large enough to be plausibly secure,
2. what the LWE problem is, and
3. heuristic justifications for why it is hard.

We’ll next construct an exceedingly simple (private key) lattice-based encryption scheme.
Throughout all of our implementions, we will need some basic functions, for example

* sampling uniformly random vectors/matrices,
* sampling vectors/matrices with bounded coordinates,
* matrix operations (multiplications, transpose, and addition).

These as straightforward to implement, but code is available [here](https://github.com/mark-schultz/lwe-for-programmers/blob/main/utils.py).
Anyway, in terms of these operations it is straightforward to implement private-key encryption.
We first go over the (conceptually) simpler noiseless case, before modifying the construction to handle noise.

# Noiseless (Private-key) Lattice-based Encryption

Given {% inline_math() %}(A, A\vec s){% end %}, the (noiseless) LWE assumption states that this is indistinguishable from random.
While this assumption is *false*, we can still pretend it is true, and construct a cryptosystem that would be secure (were it true).
The main idea we need to leverage is that

1. under the noiseless LWE assumption, {% inline_math() %}(A, A\vec s){% end %} looks like {% inline_math() %}(A, \vec u){% end %} for uniform {% inline_math() %}\vec u{% end %}.
2. given a uniform vector {% inline_math() %}\vec u{% end %}, one can obtain secure encryption by an argument similar to the one-time pad.

This second point deserves some more discussion.
First, one might be tempted define {% inline_math() %}\mathsf{Enc}_{\vec s}(\vec m) = (A, A\vec s \oplus \vec m){% end %}, where {% inline_math() %}\oplus{% end %} is an operation such as XOR.
While this is a good instinct, it doesn’t work out well here --- all of the arithmetic here is (standard) arithmetic modulo {% inline_math() %}q{% end %}, which XOR doesn’t behave particularly well with respect to.

Another natural idea is to do the same thing, but with addition modulo {% inline_math() %}q{% end %} replacing XOR.
This ends up working!
Namely, under the (false) Noiseless LWE assumption, one can show that {% inline_math() %}\mathsf{Enc}_{\vec s}(\vec m) := (A, A\vec s+\vec m){% end %} defines a secure encryption function.
Moreover, one can define decryption such that this function is correct --- it is straightforward to verify that {% inline_math() %}\mathsf{Dec}_{\vec s}(A, \vec b)= \vec b - A\vec s{% end %} works (where all arithmetic is done modulo {% inline_math() %}q{% end %}).

This gives (after we have defined the aforementioned matrix/vector/sampling operations) the following simple cryptosystem.

    import random
    from utils import *

    class NoiselessPrivKey:
        def __init__(self, n, q):
            self.n = n
            self.q = q
        def key_gen(self):
            self.s = sample_unif_vector(self.n, self.q)

        def enc(self, m):
            # Sampling A
            A = sample_unif_matrix(n, self.q)
            # Computing b := As
            b = matrix_vector_multiply(A, self.s, self.q)
            # Adding m to As
            b = vector_vector_add(b, m, self.q)
            return (A, b)

        def dec(self, ctxt):
            (A, b) = ctxt[0], ctxt[1]
            # Recomputing As
            As = matrix_vector_multiply(A, self.s, self.q)
            # Recovering m = b - As
            for i in range(self.n):
                b[i] = (b[i] - As[i]) % q
            return b

Note that this code works for cryptographically large parameters (which is {% inline_math() %}n\in [500,1000]{% end %} roughly and {% inline_math() %}q\approx 2^{10}{% end %}).
This is because lattice-based encryption is essentially just simple linear algebra on word-size integers [[^RING]]!
With this idea for how lattice-based encryption should work, we can re-introduce the noise, and fix the issues it brings about.

[^RING]: Here, “integers” is somewhat particular to FrodoKEM. Optimized schemes (based on structured lattices) such as Saber and Kyber instead do “linear algebra” with vectors/matrices of *polynomials*.

# Noisey (Private-key) Lattice-based Encryption

Introducing noise both doesn’t impact the security of our construction at all, and changes everything.
This is because the natural noisy variant of our protocol (where we add {% inline_math() %}\vec m{% end %} to the second component of {% inline_math() %}(A, A\vec s +\vec e){% end %}, rather than {% inline_math() %}(A, A\vec s){% end %}) is secure under the LWE assumption (similarly to how the prior version of our protocol can be shown to be secure under the noiseless LWE assumption).
The main difference is that the noiseless LWE assumption is clearly false, but the LWE assumption is thought to be true, i.e. we now have a secure protocol!

The issue we have to fix is correctness.
If we use the above modified encryption algorithm with our prior decryption algorithm, we get that

{% display_math() %}\mathsf{Dec}_{\vec s}(\mathsf{Enc}_{\vec s}(\vec m)) = \mathsf{Dec}_{\vec s}(A, A\vec s + \vec e +\vec m) = \vec m + \vec e\neq \vec m.{% end %}

From this, we can see that the error being zero was key to the correctness of our prior (insecure) protocol.
Can we fix this correctness issue somehow?

The answer is (obviously) yes.
The solution is straightforward --- we need a way to encode the message {% inline_math() %}\vec m{% end %} to tolerate additional noise {% inline_math() %}\vec e{% end %}.
While one can appeal to fancy techniques from coding theory, typically people just scale {% inline_math() %}\vec m\mapsto (q/2)\vec m{% end %} (when the coordinates of {% inline_math() %}\vec m\in\{0,1\}^n{% end %}), or {% inline_math() %}(q/p)\vec m{% end %} for {% inline_math() %}\vec m\in\{0,\dots,p-1\}^n{% end %} more generally.

This is to say that encryption of the form

{% display_math() %}\mathsf{Enc}_{\vec s}(\vec m) = (A, A\vec s +\vec e + (q/2)\vec m){% end %}

suffices.
For decryption, we again subtract {% inline_math() %}A\vec s{% end %} from the second component, but then need a way to map {% inline_math() %}(q/2)\vec m+\vec e\mapsto \vec m{% end %}.
To do this, we first divide by {% inline_math() %}q/2{% end %} to get {% inline_math() %}\vec m + \vec e / (q/2){% end %}, and then round to the nearest integer.
Provided the coordinates of {% inline_math() %}\vec e / (q/2){% end %} are small enough (concretely less than {% inline_math() %}1 / 2{% end %}, or equivalently the coordinates of {% inline_math() %}\vec e{% end %} must have absolute value at most {% inline_math() %}q/4{% end %}), this will be correct, and we’ll be done!

This leads to the (slightly different) code than before

    import random
    from utils import *

    class LWEPrivKey:
        def __init__(self, n, q, B):
            self.n = n
            self.q = q
            self.B = B
        def key_gen(self):
            self.s = sample_unif_vector(self.n, self.q)

        def enc(self, m):
            # Sampling A, e
            A = sample_unif_matrix(n, self.q)
            e = sample_bounded_vector(self.n, self.B)
            # Computing b := As + e
            b = matrix_vector_multiply(A, self.s, self.q)
            b = vector_vector_add(b, e, self.q)
            # Scaling m -> (q//2) m
            scaled_m = [(self.q//2) * m[i] % self.q for i in range(self.n)]
            # Adding (q//2)m to b = As + e
            b = vector_vector_add(b, scaled_m, self.q)
            return (A, b)

        def dec(self, ctxt):
            (A, b) = ctxt[0], ctxt[1]
            # Recomputing As
            As = matrix_vector_multiply(A, self.s, self.q)
            # Recovering scaled_m = b - As
            for i in range(self.n):
                b[i] = (b[i] - As[i]) % q
            # Scaling (q//2)m + e -> m
            m = [0 for _ in range(self.n)]
            for i in range(self.n):
                m[i] = round(b[i] / (self.q//2)) % 2
            return m

This gives us a complete implementation of (private-key) lattice-based encryption!
There is technically a security issues with this code (it uses pythons default RNG), but this is simple enough to fix.
Note that, even if one uses a secure RNG, you probably don’t want to use this in production --- there are *much* more efficient options if one uses the optimizations we are (intentionally) omitting.

----
