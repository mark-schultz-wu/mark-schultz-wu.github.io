+++
title = "What Is Lattice-Based Cryptography?"
date = 2026-07-20
draft = true
aliases = ["/what-is-lattice-cryptography/"]
[taxonomies]
series = ["what-is-lattice-crypto"]
tags = ["lattices", "cryptography", "history"]
[extra]
series_order = 1
+++

For approximately the last decade, the cryptographic community has been taking steps to transition towards
cryptography that is secure if a sufficiently-capable quantum computer is constructed.
These steps have reached the point of proposing RFCs including quantum-secure components into various protocols (for instance TLS).
These quantum-secure components are generally from an area called "lattice-based cryptography", and include the key-encapsulation mechanism [ML-KEM](https://csrc.nist.gov/pubs/fips/203/final), along with several lattice-based signature schemes.
These RFCs come in various forms, for example proposing "hybrid" schemes combining a (pre-existing) quantum-vulnerable component along with a (novel) quantum-secure component (that are secure if either of their components are secure), as well as RFCs proposing "pure" post-quantum schemes, with no pre-existing quantum-vulnerable component.
I won't address the technical content of these RFCs, and instead will address a certain *anxiety* I have observed in discussions regarding them.
In particular, that transitioning to these schemes will, either inadvertently or intentionally [^conspiracy], result in the replacement of our current reliable cryptographic standards with weak cryptographic schemes.
As evidence for this, I often see points made such as

[^conspiracy]: A well-known cryptographer has spent the last (roughly) decade spreading fear, uncertainty, and doubt regarding lattice-based cryptography.
This has been done in many ways (many of which have been quietly dropped as they ended up not being issues).
A central theme of the current incarnation is roughly that "NSA bad, and NSA is trying to do another [DUAL_EC_DRBG](https://en.wikipedia.org/wiki/Dual_EC_DRBG)". At a technical level these claims have very little content, so I won't directly address this FUD throughout the series.
But the perspective I write from will be informed by it --- in particular, the choice of "intentionally" here.

1. post-quantum schemes are relatively novel, so are "riskier", and
2. some post-quantum schemes (in particular the isogeny-based scheme [SIKE](https://en.wikipedia.org/wiki/Supersingular_isogeny_key_exchange)) were [completely broken](https://eprint.iacr.org/2022/975) in a very short time-period.

As a lattice-based cryptographer (the area of cryptography that all of these schemes originate from), it would be convenient if I could refute these points.
That is not the nature of cryptography.
It is consistent with everything we know that P = NP, and cryptography does not exist.
Tomorrow, ML-KEM could break.
So could RSA.
So could the discrete logarithm problem over elliptic curve groups.
There are no guarantees, and so one cannot "cure" such anxieties.

{% aside(title="Aside: P vs NP is the wrong question", fold=true) %}
P vs NP is actually the wrong problem for cryptography, and (in fact) it is possible that P != NP, but cryptography doesn't exist anyway.
For more on this, I would suggest Russell Impagliazzo's excellent ["Five Worlds" paper](https://ieeexplore.ieee.org/abstract/document/514853).
It is very approachable, and is the theoretical computer science paper I most highly recommend a non-expert to read.
{% end %}

Instead, I thought it might be useful to discuss the history of lattice-based cryptography some.
This is because

1. it is not a particularly young field (I will argue it dates back 50 years, though more commonly people would claim only 30 years), and
2. in the early years of the field (say until roughly 20 years ago) it had a very bad track record, with many devastating attacks.

This is to say that the aforementioned anxieties I have seen *are* correct, but for certain historical schemes.
Schemes such as ML-KEM can be thought of as the "lessons learned" from these prior failures, and come from a very (cryptanalytically) "boring" line of work.
