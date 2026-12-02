+++
title = "Gadget Matricies and the Uncertainty Principle"
date = 2020-10-15
draft = true
+++

Lattice-based cryptography has a variety of *slightly* different encryption
schemes.
In this post I'll discuss two common ones (the initial ["scaling" scheme due to Regev](https://cims.nyu.edu/~regev/papers/qcrypto.pdf), and a
scheme which uses the [Micciancio-Piekert "gadget" matrix](https://eprint.iacr.org/2011/501)), and show how they
can be formally connected via the Discrete Fourier transform.
Moreover, I'll discuss how a key property of the "gadget" matrix (that it has
unusually "short" preimages),
can be interpreted as a consequence of (a generalized form of) the Heisenberg uncertainty principle.

This post was getting fairly long, so I decided to split the writeup into two posts.
See this post for background material
on lattices and the Learning with Errors problem.

## The Encryption System

Recall that the LWE problem is about distinguishing the probability
distributions {% inline_math() %}(\mathbf{A}, \mathbf{A}\vec{s} + \vec{e}){% end %} and {% inline_math() %}(\mathbf{A}, \vec{u}){% end %}.
In particular, if the LWE problem is hard, then these distributions are
computationally indistinguishable (notated {% inline_math() %}\approx_c{% end %}).
This leads to a *very* simple encryption scheme --- use {% inline_math() %}\vec{u}{% end %} as a one-time pad to encrypt {% inline_math() %}\vec{m}{% end %}.
In particular, let {% inline_math() %}\vec{s}{% end %} be the secret key, and define:

{% display_math() %}
\begin{aligned}
\mathsf{Enc}_{\vec s}(\vec m) &= (\mathbf{A}, \mathbf{A}\vec{s} + \vec{e} +
\vec{m})\\
\mathsf{Dec}_{\vec s}(\mathbf{A}, \vec{b}) &= \vec{b} - \mathbf{A}\vec{s}
\end{aligned}
{% end %}

This encryption scheme is not yet correct though --- in particular:

{% display_math() %}
\begin{aligned}
\mathsf{Dec}_{\vec s}(\mathsf{Enc}_{\vec s}(\vec m)) &= (\mathbf{A}\vec{s} +
\vec{e} + \vec{m}) - \mathbf{A}\vec{s}\\
&= \vec{m} + \vec{e}
\end{aligned}
{% end %}

We can fix this by using an *error-correcting code*.
I will discuss these more in the next section, but in short these are a pair of
mappings {% inline_math() %}(\mathsf{encode}(\cdot), \mathsf{decode}(\cdot)){% end %} such that
for some set of decodable errors {% inline_math() %}\mathcal{E}{% end %}:

{% display_math() %}
\forall e\in \mathcal{E} : \mathsf{decode}(\mathsf{encode(m)} + e) = m
{% end %}

Traditional (binary) error-correcting codes are usually defined where
{% inline_math() %}\mathcal{E}{% end %} is some ball in the *Hamming metric*.
Error-correcting codes for the {% inline_math() %}\ell_2{% end %}-metric can naturally be built out of
lattices (again, as I will discuss in the next section).

Anyway, given an error-correcting code {% inline_math() %}(\mathsf{encode}(\cdot), \mathsf{decode}(\cdot)){% end %} with decodable error region {% inline_math() %}\mathcal{E}\supseteq \mathsf{supp}(\chi^m){% end %}, it is rather straightforward to show that:

{% display_math() %}
\begin{aligned}
\mathsf{Enc}'_{\vec s}(\vec m) &= \mathsf{Enc}_{\vec s}(\mathsf{encode}(\vec m))\\
\mathsf{Dec}'_{\vec s}(\mathbf{A}, \vec b) &= \mathsf{decode}(\mathsf{Dec}_{\vec
s}(\mathbf{A}, \vec b))
\end{aligned}
{% end %}

is perfectly correct.
Security is quite easy to show for this.
The argument proceeds as:

{% display_math() %}
\begin{aligned}
\mathsf{Enc}'_{\vec s}(\vec m) &= (\mathbf{A}, \mathbf{A}\vec{s} + \vec{e}) +
(0, \mathsf{encode}(\vec m))\\
&\approx_c (\mathbf{A}, \vec b) + (0, \mathsf{encode}(\vec m))\\
&\approx_s (\mathbf{A}, \vec b')
\end{aligned}
{% end %}

Here, {% inline_math() %}\approx_c{% end %} follows from the hardness of the LWE problem, and
{% inline_math() %}\approx_s{% end %} follows from the same argument as the
one-time pad.
It follows that ciphertexts are computationally indistinguishable from random,
and the scheme is semantically secure.


# The Scaling Code and the Gadget Matrix

Traditionally, one builds such codes in an ad-hoc way.
A common source of them are what you might call *lattice codes*.
Given a basis {% inline_math() %}\mathbf{B}{% end %} for the lattice {% inline_math() %}L{% end %}, you can encode {% inline_math() %}\vec{m}{% end %} by computing
{% inline_math() %}\mathbf{B}\vec{m}\in L{% end %}.
As mentioned before, each lattice point {% inline_math() %}\ell\in L{% end %} is the center of a ball of
radius {% inline_math() %}\lambda_1(L){% end %} which contains no other lattice points.
If we shrink these balls down to radius {% inline_math() %}\lambda_1(L)/2{% end %}, one can further show that
all balls are *disjoint*.
This means that given any lattice point {% inline_math() %}\ell\in L{% end %}, provided {% inline_math() %}\lvert\vec e\rvert_2 \leq \lambda_1(L)/2{% end %}, that {% inline_math() %}\ell + \vec{e}{% end %} is still in the sphere centered
at {% inline_math() %}\ell{% end %}.
So one can construct error-correcting codes from lattices!

There are a few properties that you want for this to work:

1. Encoding to be efficient (it can often be represented as {% inline_math() %}\mathsf{encode}(\vec m) = \mathbf{A}\vec m{% end %} easily, so reduces to a matrix-vector product)
2. Decoding to be efficient (this is more difficult)
3. {% inline_math() %}\lambda_1(L){% end %} to be large, while the lattice is still "dense"

The third point has to do with how much you have to "pay" (in terms of the
size of the encoding) to get this error resiliance.
The second point is additionally pretty important --- decoding as we've
described it is known as the *closest vector problem*, which is
{% inline_math() %}\mathsf{NP}{% end %}-complete for general lattices.
One has to make sure to pick lattices that you can efficiently decode, meaning
for which CVP (or some appropriately relaxed version of it) is efficient.
I'll next describe an *extremely* simple lattice for which this is true.

## The Scaling Code

Let {% inline_math() %}2\mid q{% end %} (but the generalization to any {% inline_math() %}p\mid q{% end %} is not that much more
difficult).
Define the functions:

{% display_math() %}
\begin{aligned}
\mathsf{encode}_S(m) &= (q/2)m \bmod q\\
\mathsf{decode}_S(x) &= \lfloor(2/q)x\rceil
\end{aligned}
{% end %}

Here, "S" stands for "Scaling", and {% inline_math() %}\lfloor\cdot\rceil{% end %} denotes rounding to the nearest integer.
This code can encode messages in {% inline_math() %}\{0, 1\}{% end %}, and has "ambient space" (meaning
the codomain of {% inline_math() %}\mathsf{encode}{% end %}, and domain of {% inline_math() %}\mathsf{decode}{% end %})
{% inline_math() %}\mathbb{Z}_q{% end %}.
It encodes messages onto the lattice[^1] {% inline_math() %}\{0, q/2\}{% end %} --- for {% inline_math() %}p = 2{% end %},
this is simply {% inline_math() %}\{0, q/2\}\subseteq \mathbb{Z}_q{% end %}.
One can show that {% inline_math() %}\lfloor x + e\rceil = x{% end %} for {% inline_math() %}x\in\mathbb{Z}, e\in[-1/2, 1/2){% end %}.
This is sufficient to show that:

[^1]:Astute readers will note that {% inline_math() %}L = \{0, q/2\}{% end %} cannot be a lattice, as
    {% inline_math() %}q/2 + q/2 = q\not\in L{% end %}. This is because we are interpreting {% inline_math() %}L{% end %} as a
    {% inline_math() %}q{% end %}-ary
    lattice (of *course*), so when discussing the "actual lattice" we look at
    {% inline_math() %}L + q\mathbb{Z} = (q/2)\mathbb{Z}{% end %}, which *is* a lattice (or simply do
    all of
    our operations {% inline_math() %}\bmod\ q{% end %}).
      
    Essentially we are converting between viewing {% inline_math() %}L{% end %} as a
    {% inline_math() %}\mathbb{Z}_q{% end %}-module and a {% inline_math() %}\mathbb{Z}{% end %}-module (which is the same
    thing as an abelian group).
    This is the kind of thing which is both standard, and I believe isn't
    described well enough in most places (maybe I'll write something about it
    eventually), especially as one is must *also* place a different metric on {% inline_math() %}L{% end %}
    when it is viewed as a {% inline_math() %}\mathbb{Z}_q{% end %}-module (an {% inline_math() %}\ell_2{% end %} variant
    of the so-called Lee metric).


{% display_math() %}
\begin{aligned}
\mathsf{decode}(\mathsf{encode}(m) + e) &= \lfloor (2/q)((q/2)m + e)\rceil\\
&= \lfloor m + (2/q)e\rceil
\end{aligned}
{% end %}

This correctly decodes if {% inline_math() %}(2/q)e\in [-1/2, 1/2)\implies e\in[-q/4, q/4){% end %}.
It's worth mentioning that the size of the message to be encoded is
{% inline_math() %}\log_2|\{0,1\}| = 1{% end %}, and our encoding is of size {% inline_math() %}\log_2|\mathbb{Z}_q| = \log_2 q{% end %}.
This means the "rate" of our scheme is {% inline_math() %}\log_2 2/\log_2 q = 1/\log_2 q{% end %}.
It's not hard to show that the rate is always below 1 if your encoding is injective (and therefore you can decode in
the presence of no errors), and higher rate is better.

With that analysis done (I mentioned it was simple!), we move onto the next
code.

## The Gadget Matrix Code

Another common code is the so-called "gadget matrix" code.
This is somewhat more complicated, but has a nice connection to the scaling code
which I hope to elaborate below.

Let {% inline_math() %}k\in\mathbb{N}{% end %}, and let {% inline_math() %}q = 2^k{% end %}.
Note that {% inline_math() %}2\mid q{% end %} again (our setup from before), and I quickly mention that
we can again extend this to the setting of more general {% inline_math() %}p\mid q{% end %}.

Let {% inline_math() %}\vec g = (1,2,\dots,2^{k-1}){% end %}.
The idea is now to encode {% inline_math() %}m\in\mathbb{Z}_q{% end %} by *scalar multiplying* it by
{% inline_math() %}\vec g{% end %}:

{% display_math() %}
\begin{aligned}
\mathsf{encode}(m) &= m\vec g\bmod q
\end{aligned}
{% end %}

One can check that {% inline_math() %}m\vec g\bmod q = (m, 2m, 4m, \dots, 2^{k-1}m)\bmod q{% end %}.
Say that some error {% inline_math() %}\vec e\in\mathbb{Z}_q^k{% end %} gets added to this.
Let {% inline_math() %}\vec c = m\vec g + \vec e\bmod q{% end %}, and let {% inline_math() %}\vec c_i = 2^im + e_i\bmod q{% end %} be the {% inline_math() %}i{% end %}th component of {% inline_math() %}c{% end %}.
One can write 
{% inline_math() %}m = \sum_{i = 0}^{k-1} m_i2^i{% end %} in base 2.
Then we have that:

{% display_math() %}
\begin{aligned}
\vec{c}_{k-1} &= 2^{k-1}m + \vec e_{k-1}\bmod q \\
&= 2^{k-1}m_0 + 2^k(\sum_{i = 1}^{k-1}m_i2^{i-1}) + \vec e_{k-1}\\
&\equiv (q/2)m_0 +\vec{e}_{k-1}\bmod q
\end{aligned}
{% end %}

We can therefore view the component {% inline_math() %}\vec{c}_{k-1}{% end %} as being the encoding of
{% inline_math() %}m_0{% end %} under the
*scaling code*.
It follows that we can compute {% inline_math() %}\vec m_{0} = \mathsf{decode}_S(\vec c_{k-1}){% end %}, and can
tolerate error {% inline_math() %}\vec{e}_{k-1}\in[-q/4, q/4){% end %}.
We can then examine:

{% display_math() %}
\begin{aligned}
\vec{c}_{k-2} &= 2^{k-2}m + \vec{e}_{k-2}\bmod q\\
&= 2^{k-2}m_0 + 2^{k-1}m_1 + \vec{e}_{k-2}\bmod q\\
&= (q/2)m_1 + \vec{e}_{k-2} + 2^{k-2}m_0\bmod q
\end{aligned}
{% end %}

Of course, we already know {% inline_math() %}m_0{% end %}, so we can simply compute {% inline_math() %}\vec{m}_1 = \mathsf{decode}_S(\vec{c}_{k-2} - 2^{k-2}m_0){% end %}.
We can again tolerate error {% inline_math() %}\vec{e}_{k-2}\in[-q/4, q/4){% end %}, precisely the same
as the scaling code.
One can continue this process iteratively, to derive the general rule:

{% display_math() %}
\vec{m}_i = \mathsf{decode}_S\left(\vec{c}_{k-1-i} - \sum_{j = 0}^{i-1} 2^{k-1-j}\vec{m}_j\right)
{% end %}

It follows from straightforward computations[^straightforward] after you've
observed the "general rule" above.

[^straightforward]: I've included the computations below not because I find them
    particularly interesting, but because I wrote them out, so might as well keep
    them somewhere. It was either here or commented out in the source, and I view
    the two as being roughly equivalent.
    {% display_math() %}
\begin{aligned}
\vec{c} &= m(1,2,\dots,2^{k-1}) + \vec{e} \bmod q\\
\implies \vec{c}_{k-1-i} &= 2^{k-1-i}m + \vec{e}_{k-1-i}\bmod q\\
&= 2^{k-1-i}\sum_{j = 0}^{k-1}2^jm_j + \vec{e}_{k-1-i}\bmod q\\
&= \sum_{j = 0}^{k-1}2^{k-1-i+j}m_j + \vec{e}_{k-1-i}\bmod q\\
&= \sum_{j = 0}^{i}2^{k-1-i+j}m_j + \vec{e}_{k-1-i}\bmod q\\
&= (q/2)m_i + \sum_{j = 0}^{i-1}2^{k-1-i+j}m_j + \vec{e}_{k-1-i}\bmod q\\
\implies m_i &= \mathsf{decode}_S\left(\vec{c}_{k-1-i} - \sum_{j=0}^{i-1}2^{k-1-i+j}m_j\right)
\end{aligned}
{% end %}

One can interpret this iterative process quite naturally via
*backsolving a system of linear equiations*.
To explore this more, we'll first examine a natural generalization of the Gadget
matrix construction --- explicitly decomposing {% inline_math() %}m{% end %} in base-2 first.




, showing that we can tolerate
{% inline_math() %}\vec{e}\in [-q/4, q/4)^k{% end %}.
Moreover, the rate of this is {% inline_math() %}\log_2 q/\log_2 q^k = 1/k = 1/\log_2 q{% end %}.
This has the same parameters as {% inline_math() %}k{% end %} copies of the scaling code.
Here, we mean the *direct sum* of {% inline_math() %}k{% end %} copies of the 1D lattice {% inline_math() %}L = (q/)2\mathbb{Z}{% end %}.
This just ends up being {% inline_math() %}(q/2)\mathbb{Z}^k{% end %}.

(formally, the
{% inline_math() %}k{% end %}-fold direct sum with itself, or the tensor product with the {% inline_math() %}I_k{% end %}
identity matrix).
So this codes has the same parameters of {% inline_math() %}k{% end %} copies of the scaling code ---
what gives?

## The Vandermonde Matrix and the DFT

Recall the definition of the [Vandermonde
Matrix](https://en.wikipedia.org/wiki/Vandermonde_matrix).
Given a vector {% inline_math() %}(\alpha_1,\dots, \alpha_n){% end %}, it is the matrix:

{% display_math() %}
V = \begin{pmatrix}
1 & \alpha_1 & \alpha_1^2 & \dots & \alpha_1^{n-1}\\
1 & \alpha_2 & \alpha_2^2 & \dots & \alpha_2^{n-1}\\
1 & \alpha_3 & \alpha_3^2 & \dots & \alpha_3^{n-1}\\
\vdots & \vdots & \vdots & \ddots & \vdots \\
1 & \alpha_n & \alpha_n^2 & \dots & \alpha_n^{n-1}
\end{pmatrix}
{% end %}

The Vandermonde matrix is the matrix of *polynomial interpolation*.
Let {% inline_math() %}k{% end %} be a field.
The vector space {% inline_math() %}P_n{% end %} of polynomials (with coefficients in {% inline_math() %}k{% end %}) of degree
strictly less than {% inline_math() %}n{% end %} has dimension {% inline_math() %}n{% end %}^[^polydim].
So does the vector space {% inline_math() %}k^n{% end %}, so they are isomorphic (by a linear map of
course!).
That linear map is precisely {% inline_math() %}V{% end %}.
In particular, if we identify a polynomial {% inline_math() %}p(x) = \sum_{i = 0}^{n-1}a_i x^i{% end %}
by its vector of *coefficients* (which we will denote {% inline_math() %}\vec{p}{% end %}), then one can
check that:

[^polydim]: One basis is {% inline_math() %}\{1,x,x^2,\dots,x^{n-1}\}{% end %}, in case you may have
    thought the dimension was {% inline_math() %}n+1{% end %}.

{% display_math() %}
V\vec p = (p(\alpha_1), p(\alpha_2),\dots, p(\alpha_n))
{% end %}

So the Vandermonde matrix converts between a representation of a polynomial in
terms of its *coefficients*, and a representation in terms of its *evaluation*
on {% inline_math() %}n{% end %} distinct points.
As mentioned before, these spaces are isomorphic (as vector spaces at least) for
abstract reasons --- all vector spaces over {% inline_math() %}k{% end %} of dimension {% inline_math() %}n{% end %} are
isomorphic.
The Vandermonde matrix can be interpreted as being the *explicit isomorphism*
between {% inline_math() %}P_n{% end %} and {% inline_math() %}k^n{% end %}.

How is this related to the Gadget Matrix code?
Consider the Vandermonde matrix defined by the evaluation points {% inline_math() %}(1, 2, \dots, 2^{k-1}){% end %}.
Encode {% inline_math() %}m{% end %} in the *second* slot of a vector (if we did the *first* slot, we
would get back {% inline_math() %}(m,m,\dots,m){% end %}), so {% inline_math() %}m\mapsto (0,m,\dots,0){% end %}.
Then, consider the mapping:

{% display_math() %}
V(0,m,\dots,0)^t =(m, 2m, 4m,\dots,2^{k-1}m)^t
{% end %}

This is *precisely* encoding via the gadget matrix!
We can therefore see (encoding at least) as being defined in terms of a
particular isomorphism of the underlying vector space[^vectorspace].
What does decoding look like though?

### Gadget Encoding Via Base-2 Decomposition

## Below seems bad

The particular Vandermonde matrix can be written as:

{% display_math() %}
V = \begin{pmatrix}
1 & 1 & 1 & \dots & 1 \\
1 & 2& 2^2 & \dots & 2^{k-1}\\
1 & 2^2 & 2^4 & \dots & 2^{2k-1}\\
\vdots & \vdots & \vdots & \ddots & \vdots\\
1 & 2^{k-1} & 2^{2(k-1)} & \dots & 2^{(k-1)(k-1)}
\end{pmatrix}
{% end %}

In particular, the {% inline_math() %}(i, j){% end %} term is {% inline_math() %}2^{(i-1)(j-1)}{% end %}.
When we consider this {% inline_math() %}\bmod 2^{k}{% end %}, this will be 0 precisely when
{% inline_math() %}(i-1)(j-1)\geq k{% end %}, or in particular when {% inline_math() %}j \geq \lceil\frac{k}{i-1}\rceil +1{% end %}.
Looking at a small explicit example, let {% inline_math() %}k = 5{% end %}.
Then, we have that:

{% display_math() %}
\begin{aligned}
V &= \begin{pmatrix}
1 & 1 & 1 & 1 & 1\\
1 & 2 & 4 & 8 & 16\\
1 & 4 & 16 & 0 & 0\\
1 & 8 & 0 & 0 & 0\\
1 & 16 & 0 & 0 & 0
\end{pmatrix}
\end{aligned}
{% end %}

So {% inline_math() %}V{% end %} isn't *precisely* upper triangular
<!-- TODO(conversion): the Jekyll draft had an unmatched `$$` here, an unfinished display block. -->



[^vectorspace]: Here, "overlying" is maybe a better term, as a lattice {% inline_math() %}L{% end %} is
    *contained* in some vector space {% inline_math() %}V{% end %}. There's a natural way of converting
    from some lattice to this "overlying vector space" known as the [extension
    of
    scalars](https://en.wikipedia.org/wiki/Change_of_rings#Extension_of_scalars).
    This has a quite general definition in terms of general modules (remember,
    Euclidean lattices are {% inline_math() %}\mathbb{Z}{% end %}-modules).
    In our (simple) case, one gets the object:

    {% display_math() %}
 L_{\mathbb{R}} = L\otimes_{\mathbb{Z}}\mathbb{R}
{% end %}

    Here, {% inline_math() %}\mathbb{Z}{% end %} is the *tensor product*.
    Abstractly, one represents elements of {% inline_math() %}L_{\mathbb{R}}{% end %} via a pair of
    elements {% inline_math() %}(\ell, r)\in L\times \mathbb{R}{% end %}, written {% inline_math() %}\ell\otimes r{% end %}.
    These satisfy the rule {% inline_math() %}(\ell\otimes r) = r(\ell\otimes 1){% end %}, so it's often
    best to informally write {% inline_math() %}\ell\otimes 1\to \ell{% end %}, and view
    {% inline_math() %}L_{\mathbb{R}}{% end %} as "{% inline_math() %}L{% end %} with scalar multiplication in {% inline_math() %}\mathbb{R}{% end %}",
    precisely as one wants it to be.



