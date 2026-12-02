+++
title = "Lattice Coding in Lattice Cryptography"
date = 2021-01-15
draft = true
+++
Lattice occur within two fields in theoretical computer science --- coding
theory, and cryptography.
Oddly enough, these two fields do not interact that much, and have different
conventions for similar concepts [^smoothing].
For this reason, it can often be useful to look at the conventions of the other
field.
In this post, I will do this, with applications to a class of lattice-based
encryption schemes.

[^smoothing]: (for example, the *smoothing parameter* of a
    lattice was defined in ~2006 within lattice cryptography by Micciancio and
Regev, and appears in a slightly modified way under a *different name* as the "flatness factor" within
Lattice Coding).


# A Class of LWE Encryption Schemes

It is rather simple to build an encryption scheme from the learning with errors
assumption.
This assumption is that (for certain parameters) the learning with errors
problem is hard.

> **LWE Problem**: Let {% inline_math() %}n, m, q\in\mathbb{N}{% end %}, and let {% inline_math() %}\chi{% end %} be a distribution
> on {% inline_math() %}\mathbb{Z}_q := \mathbb{Z}/q\mathbb{Z}^m{% end %}. Let {% inline_math() %}\vec{s}\gets\mathbb{Z}_q^n{% end %} Then:
>
> {% display_math() %}(\mathbf{A}, \vec{s}^t\mathbf{A} + \vec{e}) \approx_c (\mathbf{A}, \vec b){% end %}
>
> Where {% inline_math() %}\mathbf{A}\gets \mathbb{Z}_q^{n\times m}{% end %}, and {% inline_math() %}\vec b \gets > \mathbb{Z}_q^m{% end %}

The "for certain parameters" does quite a bit of work here --- it is rather
easy to show that these distributions are *statistically indistinguishable*
under certain parametrizations (namely, let {% inline_math() %}\chi{% end %} be the uniform distribution
on {% inline_math() %}\mathbb{Z}_q^m{% end %}).
As we will see later, to build useful cryptography we generally need {% inline_math() %}\chi{% end %} to
be of (comparitively) small support within {% inline_math() %}\mathbb{Z}_q^m{% end %}.
In this setting, there are certain parametrizations which are hypothesized to be
hard (generally supported by worst-case to average-case reductions from standard
lattice problems), but I will not be particularly interested in the concrete
hardness of LWE in this post --- just that there exist parameterizations that
are plausibly hard.

This leads us to define the "LWE function":

{% display_math() %}
\mathsf{LWE}_{\vec s}(m) = (\mathbf{A}, \vec{s}^t\mathbf{A} + m + \vec e)
{% end %}

where {% inline_math() %}\mathbf{A}, \vec e{% end %} are generated as in the LWE problem.
It is rather simple to show that this is (as a symmetric cryptosystem) IND-CPA
secure.
We have that {% inline_math() %}(\mathbf{A}, \mathbf{A}\vec s + m + \vec e) \approx_c (\mathbf{A}, \vec b + m) = (\mathbf{A}, \vec b'){% end %}, where the first transformation is by the hardness of the LWE problem, and the
second is by a variant of the argument of the security of the one-time pad.

The issue with the above is that the scheme is not correct.
A sensible decryption algorithm is given by:

{% display_math() %}
\mathsf{LWE}_{\vec s}^{-1}(c) = [-\vec s^t, I]c = [-\vec s^t, I](\mathbf{A}, \vec
b) = -\vec{s}^t\mathbf{A} + \vec{b}
{% end %}

Here, I use the convention that {% inline_math() %}[A, B]{% end %} denotes horizontal concatenation of
two appropriately-sized matrices, and {% inline_math() %}(A, B){% end %} denotes vertical concatenation.
This allows one to write the decryption function as a linear function of the
ciphertext, which is nice.
What isn't nice is that decryption is incorrect.
One can compute that:

{% display_math() %}
\mathsf{LWE}_{\vec s}^{-1}(\mathsf{LWE}_{\vec s}(m)) = [-\vec s^t,
I](\mathbf{A}, \vec{s}^t\mathbf{A} + m + \vec{e}) = m + \vec{e}
{% end %}

One can fix this by first encoding the message under a particular type of
error-correcting code, and then decoding the error as the final step of
decryption.
As a result, we should probably talk about some coding theory.

# Coding Theory for Lattice Cryptography

The most common way that coding theory shows up in theoretical computer science
is via the notation of binary (forward) error-correcting codes.
These are subsets {% inline_math() %}\mathcal{C}\subseteq \mathbb{F}_2^n{% end %} with certain
properties, namely that they are "well-separated" in a formal sense.
In particular, the (Hamming) distance between any two codewords is lower bounded
by some positive integer (known as the minimum distance of the code), which
allows one to correct a certain number of mistakenly flipped bits.

I find it useful to have a more abstract notion of a code.
In particular, a code has a message space {% inline_math() %}\mathcal{M}{% end %}, codebook
{% inline_math() %}\mathcal{C}{% end %}, and ambient space {% inline_math() %}\mathcal{X}\supseteq \mathcal{C}{% end %}.
Given these sets, a code is a pair of maps:

{% display_math() %}
\mathsf{encode} : \mathcal{M}\to\mathcal{C},\quad \mathsf{decode} :
\mathcal{X}\to\mathcal{M}
{% end %}

You then usually want these maps to satisfy some other property.
For example, given an admissable (correctable) error region {% inline_math() %}\mathcal{E}\subseteq \mathcal{X}{% end %}, you may want that:

{% display_math() %}
\forall m\in\mathcal{M} : \mathsf{decode}(\mathsf{encode}(m) + \mathcal{E}) = m
{% end %}

i.e. decoding can correct any admissable error.
I will call any code satisfying such a property an *error-correcting code*, and
will furthermore call it *linear* if {% inline_math() %}\mathcal{M}{% end %} and {% inline_math() %}\mathcal{X}{% end %} are
abelian groups, and {% inline_math() %}\mathsf{encode}{% end %} is a group homomorphism.

If you are unfamiliar with error-correcting codes, feel free to skip this
paragraph.
If not, note that one can recover the standard notion of an {% inline_math() %}[n, k, d]{% end %} binary code as the
above, by setting {% inline_math() %}\mathcal{M} = \mathbb{F}_2^k, \mathcal{X} = \mathbb{F}_2^n{% end %}, and {% inline_math() %}\mathcal{E} = \mathcal{B}^n_0(d){% end %} to be the Hamming (or
"{% inline_math() %}\ell_0{% end %}") ball in {% inline_math() %}\mathbb{F}_2^n{% end %} of distance {% inline_math() %}d{% end %}.

Another notion of code we will find useful is that of a *covering code*.
These are codes that are used for lossy compression.
First, I introduce the notion of *rounding* to a code.
Define {% inline_math() %}\lfloor x\rceil_{\mathcal{C}} = \mathsf{encode}(\mathsf{decode}(x)){% end %}.
A sensible interpretation of this is that it maps {% inline_math() %}x\in\mathcal{X}{% end %} to the
nearest codeword {% inline_math() %}c\in\mathcal{C}{% end %}, although this depends on
{% inline_math() %}\mathsf{encode}, \mathsf{decode}{% end %} being defined sensibly.
I will also define {% inline_math() %}x\bmod \mathcal{C} = x - \lfloor x\rceil_{\mathcal{C}}{% end %} to
be the error induced by this rounding operation.

A covering code is, for some admissable (inducable) error region
{% inline_math() %}\mathcal{E}\subseteq \mathcal{X}{% end %}, a code such that {% inline_math() %}\mathcal{X}\bmod\mathcal{C}\in \mathcal{E}{% end %}
In particular, covering codes can compress any point in ambient space to a
codeword (which may have smaller representations) while inducing bounded error.

As mentioned before, given an error-correcting code, one can define:

{% display_math() %}
\mathsf{Enc}_{\vec s}(m) = \mathsf{LWE}_{\vec s}(\mathsf{encode}(m)),\quad
\mathsf{Dec}_{\vec s}(c) = \mathsf{decode}(\mathsf{LWE}_{\vec s}^{-1}(c))
{% end %}

provided parameters are chosen correctly (in particular, that the
error-correcting code can correct errors from the distribution {% inline_math() %}\chi{% end %} from the
LWE problem), this gives a perfectly correct encryption scheme, which by our
prior discussion is IND-CPA secure.

With this motivation, there's a natural question --- how does one *find* an
error-correcting code of suitable parameters?
Funnily enough, a (relatively standard) way to construct an error-correcting
code for use in lattice cryptography is via lattices themselves.

## The Coding-theoretic Interpretation of the Hardness of LWE

There is a standard coding-theoretic interpretation of the hardness of LWE.
In particular, an LWE sample {% inline_math() %}(\mathbf{A}, \mathbf{A}\vec s + \vec e){% end %} can be
interpreted as the encoding of the secret key {% inline_math() %}\vec s{% end %} by the random linear
code {% inline_math() %}\mathbf{A}{% end %}.
This is then sent through the noisy channel {% inline_math() %}X\mapsto X + \vec e{% end %}, which an
adversary then has to decode to recover {% inline_math() %}\vec s{% end %}.
Random linear codes actually have quite good parameters, so it would be quite
useful if we were able to decode them.
Of course, the above story says nothing about which parameters the LWE problem
is easy/hard for, so isn't technically worth much.

Still, this connects the "basic" component of LWE encryption to the *channel
coding* problem (which is the problem of finding good error-correcting codes),
not the *source coding* problem (the problem of finding good covering codes).

# Lattices and Codes

Slightly simplistically [^simplistic], a lattice is a discrete subspace
{% inline_math() %}L\subseteq\mathbb{R}^n{% end %}. 
Any lattice can be written as {% inline_math() %}L = \mathbf{B}\mathbb{Z}^k{% end %} where
{% inline_math() %}\mathbf{B}\in\mathbb{R}^{n\times k}{% end %}, where {% inline_math() %}\mathbf{B}{% end %} is known as a
*basis* of the lattice, and {% inline_math() %}k{% end %} is known as the *rank*. Not every choice of
{% inline_math() %}\mathbf{B}{% end %} leads to a lattice (as {% inline_math() %}\mathbf{B}\mathbb{Z}^k{% end %} will not always
be discrete). We will restrict to lattices which are full-rank, meaning where
{% inline_math() %}k = n{% end %}.

[^simplistic]: This is simplistic as mathematically a lattice can be a "discrete subspace" of a
    different space, and the space has to come with some notion of distance (otherwise abstractly as groups
    all lattices are isomorphic to {% inline_math() %}\mathbb{Z}^k{% end %}). Mathematically one often
    specifies a quadratic form, so lattices are a type of "Quadratic Space" (similar
    to how linear algebra studies linear spaces). One can instead specify lattices
    as a discrete subspace with some associated metric. These nuances will not be
    important.

One should view a lattice {% inline_math() %}L\subseteq \mathbb{R}^n{% end %} as analougous to a *linear* code
{% inline_math() %}\mathcal{C}\subseteq \mathbb{F}_2^n{% end %}. The "{% inline_math() %}\mathbb{R}{% end %} analogue" of a binary error-correcting
code is commonly known as a "sphere packing". A sphere packing is a subset
{% inline_math() %}\mathcal{S}\subseteq \mathbb{R}^n{% end %} such that one can (for some fixed radius {% inline_math() %}r{% end %})
place *non-overlapping* spheres {% inline_math() %}\mathcal{B}_2^n(r){% end %} around each point in {% inline_math() %}\mathcal{S}{% end %}.
In some dimensions [^dimensions] it is known that non-lattice packings are
better (under a certain notion of density) than lattice packings.
Apparently any non-lattice packing can be approximated by "almost" lattice
packings (writing it as a union of cosets of lattice packings), but I have only
seen this statement quoted, and haven't seen a proof.

[^dimensions]: Lattice packings are an area of math where results are *highly*
    dependent on the dimension under consideration. For example, optimal sphere
    packings are known in dimensions {% inline_math() %}\{1,2,3,8,24\}{% end %}, due to quite different
    constructions being possible in dimensions 8 and 24 (the Gosset and Leech
    lattices). These constructions are independently interesting, are connected
    to "extremal" coding-theoretic constructions (the Hamming and Golay codes),
    and to sporadic simple groups.

## Construction A

There are a family of well-known ways to convert between lattices and codes
(often called "Constructions", for example Construction A, B, C, D, E, etc).
The simplest relates a binary code {% inline_math() %}\mathcal{C}\subseteq \mathbb{F}_2^n{% end %} and a
lattice {% inline_math() %}L\subseteq \mathbb{R}^n{% end %}.
There is a map in each direction:

{% display_math() %}
\mathcal{C}\mapsto \mathcal{C} + 2\mathbb{Z}^n,\quad  L \mapsto L\bmod 2
{% end %}

One can extend this to {% inline_math() %}q{% end %}-ary codes (meaning subsets of {% inline_math() %}\mathbb{Z}_q{% end %}) in
a rather straightforward way.
The first of these sends {% inline_math() %}\mathcal{C}\subseteq \mathbb{Z}_q^n{% end %} (which one can view as a point cloud
within the box {% inline_math() %}\lbrack-q/2, q/2)^n\cap \mathbb{Z}^n{% end %}) to the set {% inline_math() %}\mathcal{C} + q\mathbb{Z}^n{% end %}. One can interpret this as "copying" the point cloud around to the points of
{% inline_math() %}q\mathbb{Z}^n{% end %}.
The reverse direction can be thought of as "merging" all of the boxes
together.

Within lattice cryptography, one often works with the following lattices (where
{% inline_math() %}\mathbf{A}\in\mathbb{Z}_q^{d\times n}{% end %}):

{% display_math() %}
\Lambda_q(\mathbf{A}) = \{\vec x\in\mathbb{Z}^n \mid \exists x\in\mathbb{Z}^k
: \mathbf{A}\vec{x}\equiv \vec x\bmod q\},\quad \Lambda_q(\mathbf{A})^\perp =
\{\vec y \in\mathbb{R}^n\mid \mathbf{A}\vec y\equiv 0\bmod q\}
{% end %}

These are the "{% inline_math() %}q{% end %}-ary image" and "{% inline_math() %}q{% end %}-ary kernel" of the code.
These are dual in a formal sense (see [these
slides](https://cseweb.ucsd.edu/~daniele/papers/DualitySlides.pdf)) that we will
not need.

# A High-Rate Encryption Scheme

LWE ciphertexts are of the form {% inline_math() %}(\mathbf{A}, \vec b := \mathbf{A}\vec s + \mathsf{encode}_E(m) + \vec e){% end %}, where {% inline_math() %}E{% end %} is an error-correcting code.
If one wants these ciphertexts to be smaller, there is a quite silly thing that
you can do --- compress them! Of course, you can't help for lossless compression
(this would contradict the pseudorandomness of the LWE distribution), but lossy
compression could still *potentially* work, as we're *already* wrapping our
message in an error-correcting code.

Oddly enough, this idea precisely works!
In particular, if one lets {% inline_math() %}Q{% end %} be some covering code, then the encryption
scheme:

{% display_math() %}
\mathsf{Enc}_{\vec s}(m) = (\mathbf{A}, \mathsf{decode}_Q(\mathsf{LWE}_{\vec s}(\mathsf{encode_E(m)})),\quad \mathsf{Dec}_{\vec s}(c) = \mathsf{decode}_E(\mathsf{LWE}_{\vec s}^{-1}(\mathsf{encode}_Q(c)))
{% end %}

works under quite reasonable conditions.
I didn't mention the parameters you have to set before for correctness, but it
isn't difficult to check that if {% inline_math() %}\vec e\gets \chi{% end %} is the error distribution,
then ones that {% inline_math() %}\mathsf{supp}(\chi)\subseteq \mathcal{E}{% end %}, where
{% inline_math() %}\mathsf{E}{% end %} is the allowable error region of {% inline_math() %}E{% end %}.
In this new construction, you have to correct quantization error as well --- so
you need that {% inline_math() %}\mathsf{supp}(\chi) + \mathcal{Q}\subseteq \mathcal{E}{% end %}, where
{% inline_math() %}\mathcal{Q}{% end %} is the inducable error region of {% inline_math() %}Q{% end %}.
The proof of correctness under these conditions is straightforward (although I
don't have as elegant of a way to write it notationally as I might want).
One starts by writing out:

{% display_math() %}
\mathsf{Dec}_{\vec s}(\mathsf{Enc}_{\vec s}(\vec m)) =
(\mathsf{decode}_E\circ\mathsf{LWE}_{\vec s}^{-1}\circ\mathsf{encode}_Q\circ
\mathsf{decode}_Q\circ\mathsf{LWE}_{\vec s}\circ \mathsf{encode}_E)(\vec m)
{% end %}

Then you "pair" up things iteratively, i.e. replace the {% inline_math() %}\mathsf{encode}_Q\circ\mathsf{decode}_Q{% end %}
functions with the function {% inline_math() %}\vec x\mapsto \lfloor \vec x\rceil_Q{% end %} (that's the
definition), which you can then write as {% inline_math() %}x - x\bmod Q = x - \mathcal{Q}{% end %}.
Repeating this, you end up with {% inline_math() %}\mathsf{decode}_E(\mathsf{encode}_E(\vec m) + \mathsf{supp}(\chi) - \mathcal{Q}){% end %}, i.e. get correct decoding if
{% inline_math() %}\mathsf{supp}(\chi) + (-\mathcal{Q})\subseteq \mathcal{E}{% end %}.
Interestingly, you don't need that your codes are nested, or even linear.
Assuming both of these hold though, you can write encryption in a rather nice
form:

{% display_math() %}
\mathsf{Enc}_{\vec s}(\vec m) = (\mathbf{A}, T\vec m +
\mathsf{decode}_Q(\mathsf{LWE}_{\vec s}(0)))
{% end %}

Here, {% inline_math() %}T{% end %} is a certain integer matrix that "relates" (the generator matrices
of) two nested lattice that I will not discuss.
This is a rather nice representation of things though, because it makes it
*obvious* that after this compression operation one is still lefted with an
encryption scheme admitting some degree of additive homomorphism.

Interestingly, this simple technique of compressing the ciphertext is enough to
get one a higher rate scheme than before.
In fact, one can get rates that were *impossible* before, which is quite
interesting to think about.
