+++
title = "Sensitivity as the Operator Norm of a Derivative"
date = 2020-10-15
aliases = ["/dpsensitivity/"]
[taxonomies]
tags = ["differential-privacy", "weird-construction"]
+++
Differential Privacy is an area which has seen wide interest
(both in academia and real-life) in recent years.
But what *is* differential privacy?
As I don’t work in this area, I’m rather ill-suited to say anything --- but
at least why does it have that name?
Frank McSherry (one of the founders of the area, who shares the [Godel
Prize](https://en.wikipedia.org/wiki/G%C3%B6del_Prize) as a result)
[states that it was one of several names
considered](https://crypto.stackexchange.com/questions/77324/what-does-the-term-differential-in-differential-privacy-mean), including others like “Marginal Privacy” or “Incremental Privacy”.
He further states that he thinks the name “stuck” due to an analogy with
differential cryptanalysis.

This post is a relatively quick note on how “differential” objects show up
(implicitly) in differential privacy.
This is somewhat unsurprising, but formalizing this has been sufficiently weird
journey that it seemed like it should be shared with others.


# What is Differential Privacy?

To avoid this post dragging on too long, I’m going to answer “I’m not telling”.
My plan is to do this *regardless if I really know*, so this response is actually
differentially private (ha).

For people who actually want to know, there are a variety of excellent technical
resources to learn.
In particular [The Algorithmic Foundations of Differential
Privacy](https://privacytools.seas.harvard.edu/files/privacytools/files/the_algorithmic_foundations_of_differential_privacy_0.pdf) by Dwork and Roth is great.
I’ll defer to them for an introduction, and even adopt their notation.
Really, the entirety of this post is pointing out that a common parameter within
differential privacy can be interpreted in terms of a deceptively simple
equation.
To cut to the chase:

{% display_math() %}\Delta_{\vec x, p}(f) = \lVert \nabla f(\vec x)\rVert_p{% end %}

Where {% inline_math() %}\Delta_{\vec x, p}(f){% end %} is the local {% inline_math() %}\ell_p{% end %} sensitivity of {% inline_math() %}f{% end %} at
{% inline_math() %}\vec x{% end %}.
This immediately implies the following for the global sensitivity
{% inline_math() %}\Delta_p(f){% end %}:

{% display_math() %}\Delta_p(f) = \max_{\vec x\in\mathbb{N}^{|\mathcal{X}|}} \lVert \nabla f(\vec
x)\rVert_p{% end %}

So in effect, if you define triangles correctly, you can “flip” one upside
down (or right-side up --- I do not know the natural orientation of triangles).
Before discussing the “discrete derivative” definitions which will be needed to
interpret the right-hand side, we should probably talk about the quantity on the
left-hand side.

# The sensitivity of a function

As mentioned before, I will use the notation of Dwork and Roth’s book.
Definition 3.1 and 3.8 define the (global) {% inline_math() %}\ell_1{% end %} and {% inline_math() %}\ell_2{% end %} sensitivities.
Upon reading both of them, there is a straightforward generalization to
{% inline_math() %}\ell_p{% end %} sensitivities, which I give below:

> The global {% inline_math() %}\ell_p{% end %} sensitivity of a function {% display_math() %}f :
> \mathbb{N}^{|\mathcal{X}|}\to\mathbb{R}^k{% end %} is:
>
> {% inline_math() %}\Delta_p(f) = \max_{\vec{x}, \vec{y}\in\mathbb{N}^{|\mathcal{X}|} : \lVert \vec x - \vec y \rVert_1 = 1} \lVert f(\vec x) - f(\vec y)\rVert_p{% end %}

One can also speak of the “local” sensitivity of a function *at* at point
{% inline_math() %}\vec{x}\in\mathbb{N}^{|\mathcal{X}|}{% end %}.
This can be viewed as the global sensitivity where
{% inline_math() %}\vec{x}\in\mathbb{N}^{|\mathcal{X}|}{% end %} is *fixed*.
An {% inline_math() %}\ell_1{% end %} version of this is mentioned in definition 7.1.
As no notation is given, I will write {% inline_math() %}\Delta_{p, \vec x}(f){% end %}.

> The local {% inline_math() %}\ell_p{% end %} sensitivity of a function
> {% inline_math() %}f : \mathbb{N}^{|\mathcal{X}|} \to \mathbb{R}^k{% end %} is:
> 
> {% display_math() %}\Delta_{p, \vec x}(f) = \max_{\vec y\in\mathbb{N}^{|\mathcal{X}|} : \lVert
> \vec x - \vec y\rVert_1 = 1} \lVert f(\vec x) - f(\vec y)\rVert_p{% end %}

One can easily see that {% inline_math() %}\Delta_p(f) = \max_{\vec x\in\mathbb{N}^{|\mathcal{X}|}}\Delta_{p, \vec x}(f){% end %}.
As the global sensitivity is more common, I’ll quickly describe the motivation
for it.

Generally this is explained in a few steps.
First, it is stated (or already known) that {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %} is
the natural domain of an arbitrary database.
Intuitively, a *record* in a database is an element {% inline_math() %}r\in\mathcal{X}{% end %}, for some
finite set {% inline_math() %}\mathcal{X}{% end %}.
Then the *database* is a collection of records, where you count the multiplicity
of each record.
It therefore lives in {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %}.
Next, one notes that the condition that {% inline_math() %}\lVert \vec x-\vec y\rVert_1 = 1{% end %} can be
interpreted as “the databases {% inline_math() %}\vec x{% end %} and {% inline_math() %}\vec y{% end %} are neighboring”, in that they
differ in how many times a particular record occurs by a count of 1.
Finally, the condition {% inline_math() %}\lVert f(\vec x) - f(\vec y)\rVert_p{% end %} is interpreted as
quantifying how much {% inline_math() %}f(\vec x) - f(\vec y){% end %} can change on neighboring records.
The local sensitivity still bounds how much {% inline_math() %}f{% end %} can change on neighboring
records, but it *in particular* bounds how much {% inline_math() %}f{% end %} can change on records
which neighbor {% inline_math() %}\vec x{% end %}.

Given language like “The {% inline_math() %}\ell_p{% end %} sensitivity quantifies how much a function
{% inline_math() %}f{% end %} can change on adjacent points”, it seems entirely unsurprising that you
can characterize it in terms of a derivative-like concept.
But what *is* a derivative for a function with the domain {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %}?

## Discrete derivatives

Throughout this section, I will define “discrete” analogus of the:

1. Derivative {% inline_math() %}f'{% end %}
2. Partial Derivative {% inline_math() %}(\partial/\partial x_i)f{% end %}
3. Gradient {% inline_math() %}\nabla f{% end %}

I will do this by defining a (reasonable) “discrete” analogue of {% inline_math() %}f'{% end %}, and
then showing that in the continuous case, one can define {% display_math() %}(\partial/\partial
x_i)f{% end %} abstractly in terms of {% inline_math() %}f'{% end %}, and {% inline_math() %}\nabla f{% end %} abstractly in terms of
{% inline_math() %}(\partial/\partial x_i)f{% end %}.
I’ll then shove the discrete version of {% inline_math() %}f'{% end %} through this set of
transformations to end up with a discrete version of {% inline_math() %}\nabla f{% end %}.
This “pipeline” is the sense in which I mean that my definition of the discrete
gradient is *natural*.

To highlight the similarities throughout this, I will use the same notation for
discrete and continuous derivatives.
If one wanted to actually compute with these, you could just check the domain of
{% inline_math() %}f{% end %} to see which of the two methods to apply.
Anyway, onwards to technical content.

First, I’ll restrict to “1 dimensional” functions {% display_math() %}f :
\mathbb{N}\to\mathbb{R}{% end %}, before generalizing to something more useful.

Recall that the (continuous) derivative is traditionally defined via the
*difference quotient*:

{% display_math() %}f'(x) = \lim_{h\to 0, h\neq 0}\frac{f(x+h) - f(x)}{h}{% end %}

If we want to restrict to discrete domains, we have to make sure that {% inline_math() %}x+h{% end %} is
discrete (as it must be in the domain of {% inline_math() %}f{% end %}).
In our setting, this means that {% inline_math() %}h\in\mathbb{N}{% end %}.
As we need {% inline_math() %}h\neq 0{% end %}, this itself really means that we need {% inline_math() %}h = 1{% end %}, so can
define:

{% display_math() %}f'(x) = \frac{f(x+1) - f(x)}{1} = f(x+1) - f(x){% end %}

This definition is fairly standard (known as the [forward difference
operator](https://en.wikipedia.org/wiki/Finite_difference)), and denoted
{% inline_math() %}\Delta(f){% end %}.
As {% inline_math() %}\Delta{% end %} is *already* a super overloaded symbol in this post, I will
instead refer to it as {% inline_math() %}f'(x){% end %}.

How do we generalize (continuous) derivatives to higher dimensions?
The way that most people learn is the [partial
derivative](https://en.wikipedia.org/wiki/Partial_derivative#Formal_definition):

> Let {% inline_math() %}f : \mathbb{R}^n\to \mathbb{R}{% end %}.
> The *partial derivative* of {% inline_math() %}f{% end %} with respect to the variable {% inline_math() %}x_i{% end %} is defined
as:
>
> {% display_math() %}\frac{\partial}{\partial x_i}f(\vec{x}) = \lim_{h\to 0, h\neq 0}
> \frac{f(\vec{x} +he_i) - f(\vec{x})}{h}{% end %}

I will interpret the partial derivative as the 1D derivative of a particular
unary function.
The particular function is:

{% display_math() %}F_{\vec x, i}(t) = f(\vec x - \vec{x}_i + e_i + te_i){% end %}

One can check that in the continuous case this is such that {% display_math() %}F_{\vec x,
i}'(\vec x_i) = (\partial/\partial x_i)f(\vec x){% end %}.

When applied to the discrete derivative, one gets that:

> Let {% inline_math() %}f : \mathbb{N}^n\to \mathbb{R}{% end %}.
> For any {% inline_math() %}\vec{x}\in\mathbb{N}^n{% end %} and {% inline_math() %}i\in[n]{% end %}, let {% inline_math() %}F_{\vec{x}, i}(y) = f(\vec x - \vec{x}_ie_i + te_i){% end %}
> The *discrete partial derivative* of {% inline_math() %}f{% end %} with respect to the variable
> {% inline_math() %}x_i{% end %} is defined as:
>
> {% display_math() %}\begin{aligned}
 (\partial/\partial x_i)f(\vec{x}) &= F_{\vec{x}, i}'(\vec{x}_i)\\
&= f(\vec x + e_i) - f(\vec x)
 \end{aligned}{% end %}

I’ll quickly mention that (something close to this) [seems like it is used *some places*](https://en.wikipedia.org/wiki/Finite_difference#Multivariate_finite_differences).
For further motivation for why this
may be a sensible “discrete partial derivative”, I’ll point to a conceptually close definition of “{% inline_math() %}\mathbb{F}_2{% end %}-partial derivatives”, which take a similar form (such as in [this
paper](http://web.cs.ucla.edu/~sherstov/pdf/directional.pdf), near theorem 1.5).

Of course, sensitivity is defined for functions {% display_math() %}f :
\mathbb{N}^{|\mathcal{X}|}\to\mathbb{R}^k{% end %}, so we have one final step of
generalization to do.
Recall that the gradient is just a vector containing the partial derivatives in
each direction:

{% display_math() %}\nabla f(x) = ((\partial/\partial x_1)f(x),\dots, (\partial/\partial
x_n)f(x)){% end %}

I will then define the “discrete gradiant” in the same way below:

{% display_math() %}\nabla f(x) = ((\partial/\partial x_1)f(x), \dots, (\partial/\partial x_n)f(x)){% end %}

Before proceeding, we need to note that (when the codomain of {% inline_math() %}f{% end %} is dimension
    {% inline_math() %}>1{% end %}) {% inline_math() %}\nabla f(x){% end %} is most naturally a *matrix* (called the [*Jacobian* matrix](https://en.wikipedia.org/wiki/Jacobian_matrix_and_determinant)), whose {% inline_math() %}i{% end %}th column
is {% inline_math() %}(\partial/\partial x_i)f(x){% end %}.
I will still notate this {% inline_math() %}\nabla f{% end %}
I will define the norm of a matrix to be its [*operator
norm*](https://en.wikipedia.org/wiki/Operator_norm).
The general definition of this is included below:


> Let {% inline_math() %}M : V\to W{% end %} be a linear operator, and let {% inline_math() %}\lVert\cdot\rVert_V{% end %},
> {% inline_math() %}\lVert\cdot\rVert_W{% end %} be norms on {% inline_math() %}V{% end %} and {% inline_math() %}W{% end %} respectively.
> Define the norm of {% inline_math() %}M{% end %} by:
>
> {% display_math() %}\lVert M\rVert = \sup\{\lVert Mv\rVert_W \mid v\in V, \lVert v\rVert_V =
> 1\}{% end %}

Of course, our domain is {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %}.
What norm are we picking on it?
This choice is key to the entire construction, so I will discuss it in a little
more depth.

## Viewing {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %} as a normed space

The natural norm to put on {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %} is a norm induced by
viewing it as a subset of {% inline_math() %}\mathbb{R}^{|\mathcal{X}|}{% end %}.
This is precisely the choice I will make.
If this is so straightforward, why does this have its own separate section?

What is *less* straightforward is what the (closed) unit ball on
{% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %} looks like.
Or actually, it’s a little *too straightforward*.
This is clearly the intersection of the unit ball in {% inline_math() %}\mathbb{R}^{|\mathcal{X}|}{% end %} with {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %}.
What is a little odd is that, for any {% inline_math() %}p\in (1,\infty){% end %}, it is *also* clear
that the only points in this ball are 0, along with the “standard basis vectors”
{% inline_math() %}e_i{% end %}.
Quickly notice that:

1. In the {% inline_math() %}\ell_\infty{% end %} norm this isn’t the case (for example, {% display_math() %}(1,1,\dots,
   1){% end %} is in the ball).

2. This is an “easy” example of where the closed unit ball (things of norm
   {% inline_math() %}\leq 1{% end %}) is not the same as
   the closure of the open unit ball (things with norm {% inline_math() %}<1{% end %}).
   The open unit ball, in any {% inline_math() %}\ell_p{% end %} norm, will just be {% inline_math() %}\{0\}{% end %}.

This is all to say that for {% inline_math() %}p\in(1,\infty){% end %}, we have that:

{% display_math() %}\begin{aligned}
\{\vec x\in\mathbb{N}^{|\mathcal{X}|} \mid \lVert \vec x\rVert_p \leq 1\} &= \{0\} \cup \{\vec x\in\mathbb{N}^{|\mathcal{X}|} \mid \lVert \vec x\rVert_p = 1\}\\
&= \{0\}\cup \{e_i\mid i\in[|\mathcal{X}|]\}
\end{aligned}{% end %}

The above implies that when we define the operator norm, the *particular* norm
we choose on the domain does not really matter (as long as it is not the
{% inline_math() %}\ell_\infty{% end %} norm), as the elements of norm exactly 1 will always be
precisely the standard basis of the “overlying” vector space.
For this reason, we will write:

{% display_math() %}\begin{aligned}
\lVert M\rVert_p &= \sup\{\lVert Mv\rVert_p \mid
v\in\mathbb{N}^{|\mathcal{X}|}, \lVert v\rVert_p = 1\}\\
&= \sup\{\lVert Mv\rVert_p \mid v\in\{e_i\}, i\in[|\mathcal{X}|]\}
\end{aligned}{% end %}

To denote the operator norm of a linear map {% display_math() %}M :
\mathbb{N}^{|\mathcal{X}|}\to\mathbb{R}^k{% end %}.

We could be putting *any* {% inline_math() %}\ell_p{% end %} norm on the domain while doing this, and
will end up with an equivalent definition.
We’ll next show how this leads to a quite natural interpretation of the
{% inline_math() %}\ell_p{% end %} sensitivity as the maximum of the operator norm of {% inline_math() %}\nabla f(\vec{x}){% end %} over {% inline_math() %}\vec{x}\in\mathbb{N}^{|\mathcal{X}|}{% end %}.

# The {% inline_math() %}\ell_p{% end %} sensitivity as a norm bound on the Jacobian matrix

Let {% inline_math() %}f : \mathbb{N}^{|\mathcal{X}|} \to \mathbb{R}^k{% end %}.
We will next show the following:

> {% inline_math() %}\Delta_{\vec x, p}(f) = \lVert \nabla f(\vec x)\rVert_p{% end %}

By taking maxes over {% inline_math() %}\vec x{% end %}, this also implies our expression for the global
sensitivity.
The proof is rather straightforward.
By the characteriation of norm-1 elements of {% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %}, we
have that the operator norm will be:

{% display_math() %}\lVert \nabla f(\vec x)\rVert_p = \sup\{\lVert [\nabla f(\vec x)] e_i\rVert_p\mid i\in[|\mathcal{X}|]\}{% end %}

This is clearly equivalent to {% inline_math() %}\max_{e_i}\lVert \nabla [f(\vec x)] e_i\rVert_p{% end %}.
Note that {% inline_math() %}[\nabla f(\vec x)] e_i{% end %} is the {% inline_math() %}i{% end %}th column of {% inline_math() %}\nabla f(\vec x){% end %}, which is precisely {% inline_math() %}(\partial/\partial x_i)f(\vec x){% end %}.
It follows that:

{% display_math() %}\begin{aligned}
\lVert \nabla f(\vec x)\rVert_p &= \max_{i}\lVert (\partial/\partial x_i)f(\vec x)\rVert_p
&= \max_i \lVert f(\vec x + e_i) - f(\vec
x)\rVert_p
\end{aligned}{% end %}

This is *nearly* the {% inline_math() %}\ell_p{% end %} sensitivity, except we are maximizing over the
choice of {% inline_math() %}\vec x + e_i{% end %}, rather than {% inline_math() %}\vec y{% end %}
such that {% inline_math() %}\lVert \vec x - \vec y\rVert_1 = 1{% end %}.
But these can readily be seen to be equivalent --- as norm 1 elements in
{% inline_math() %}\mathbb{N}^{|\mathcal{X}|}{% end %} are precisely standard basis vectors, we have
that {% inline_math() %}\vec x, \vec y{% end %} that are adjacent are of the form {% display_math() %}\vec x = \vec y \pm
e_i{% end %} for some {% inline_math() %}i{% end %}.

It follows that:

{% display_math() %}\Delta_{\vec x, p}(f) = \lVert \nabla f(\vec x)\rVert_p{% end %}

and:

{% display_math() %}\Delta_{p}(f) = \max_{\vec x\in\mathbb{N}^{|\mathcal{X}|}} \Delta_{\vec x,
p}(f) = \max_{\vec x\in\mathbb{N}^{|\mathcal{X}|}} \lVert \nabla f(\vec
x)\rVert_p{% end %}

# An explicit calculation in this framework

To flesh this out a little more, I’ll next do a sensitivity calculation in the
above language.
I imagine this will look essentially like a sensitivity calculation in the
“standard” setting.

Recall that a database {% inline_math() %}\vec{x}\in \mathbb{N}^{|\mathcal{X}|}{% end %} is a count of
the multiplicities of various records {% inline_math() %}r\in\mathcal{X}{% end %}.
What does a function of a databse look like then?
For example, if we have a database of names + ages, and want to compute the
average age, how do we do this in the “histogram” representation?

There are at least two ways to interpret this --- as I do essentially no differential privacy, I have no clue which is correct.
But the first is much nicer to work with, so I will use it (after briefly
discussing both options).

1. A database of ages can be identified with a vector {% display_math() %}\vec x = (x_0,x_1,\dots,
   x_{122}){% end %}, where {% inline_math() %}122{% end %} is an absolute upper bound on the age of a
   person (chosen as it is the [oldest verified
   age](https://en.wikipedia.org/wiki/List_of_the_verified_oldest_people)).

2. A database of peoples ages can be identified with a vector of *tagged ages*
   {% inline_math() %}(x_{n_0, 0}, x_{n_0, 1},\dots, x_{n_0, 122}, x_{n_1,0},\dots){% end %}, where
   {% inline_math() %}n_i{% end %} are the collection of *admissible names*.

While the second definition defines the database itself better (and is a *much*
more useful definition if we want to query the average number of vowels in each
persons name, or something else), the first leads to significantly “smaller”
databases generically.
Maybe viewing databases as multi-sets instead of vectors is what makes the
second the more appropriate definition --- I don’t know.
All I know is I want to compute the sensitivity of the average age of someone,
and the first definition is easier to work with, so I will look at it for this
example.

The average age under the first definition is:

{% display_math() %}\mathsf{mean}(\vec{x}) = \frac{\sum_{i = 0}^{122} i \vec{x}_i}{\sum_{i = 0}^{122} \vec{x}_i} \sim \frac{123\mathbb{E}[\vec x]}{\lVert \vec x\rVert_1}{% end %}

Here, the expectation is taken with respect to a uniform distribution on
{% inline_math() %}\{0,1,\dots, 122\}{% end %} (a set of size {% inline_math() %}123{% end %}).
I use it mostly as compact notation for the sum.
This still has a fairly sensible discrete gradient:

{% display_math() %}\begin{aligned}
(\partial/\partial x_i)f(\vec x) &= \mathsf{mean}(\vec x + e_i) - \mathsf{mean}(\vec x) \\
&=\frac{123\mathbb{E}[\vec x + e_i]}{\lVert \vec x + e_i\rVert_1} -
\frac{123\mathbb{E}[\vec x]}{\lVert \vec x\rVert_1}\\
&= 123\left(\frac{\mathbb{E}[\vec x] + i}{\lVert \vec x\rVert_1 + 1} -
\frac{\mathbb{E}[\vec x]}{\lVert \vec x\rVert_1}\right)\\
&= 123\left(\frac{\lVert \vec x\rVert_1\mathbb{E}[\vec x] + i\lVert \vec x\rVert_1 -
(\lVert \vec x\rVert_1 + 1)\mathbb{E}[\vec x]}{\lVert \vec x\rVert_1(\lVert \vec
x\rVert_1 + 1)}\right)\\
&= 123\frac{i - \mathbb{E}[\vec x]}{\lVert \vec x\rVert_1 + 1}\\
&= 123\frac{\mathbb{E}[e_i - \vec x]}{\lVert x \rVert_1 + 1}
\end{aligned}{% end %}

Note that we can convert from {% display_math() %}\lVert \vec x + e_i\rVert_1 \to \lVert \vec
x\rVert_1 + 1{% end %} as {% inline_math() %}\vec x\in\mathbb{N}^{|\mathcal{X}|}{% end %} (so the absolute value
in the definition of the {% inline_math() %}\ell_1{% end %} norm is immaterial), but we cannot
necessairly convert back from {% inline_math() %}\lVert \vec x \rVert_1 + 1{% end %} to {% inline_math() %}\lVert \vec x - e_i\rVert_1 = \lVert e_i - \vec x\rVert_1{% end %}.
We can instead write:

{% display_math() %}\begin{aligned}(\partial/\partial x_i)\mathsf{mean}(\vec x) &= 123\frac{\mathbb{E}[e_i - \vec
x]}{\lVert \vec x\rVert_1 + 1}\\
&= \frac{\lVert e_i - \vec x\rVert_1}{\lVert \vec x\rVert_1 + 1}\mathsf{mean}(e_i - \vec
x)\\
&= -\frac{\lVert \vec x - e_i\rVert_1}{\lVert \vec x + e_i\rVert_1}\mathsf{mean}(\vec x - e_i)
\end{aligned}{% end %}

If we then want to compute the noise sensitivity from this, we need to compute:

{% display_math() %}\begin{aligned}\max_{\vec x \in\mathbb{N}^{|\mathcal{X}|}}\max_i \lVert (\partial/\partial
x_i)f(\vec x)\rVert_p&= \max_{\vec x\in \mathbb{N}^{|\mathcal{X}|}}\max_i
\frac{\lVert 123\mathbb{E}[\vec x - e_i]\rVert_p}{\lVert x + e_i\rVert_1}
\end{aligned}
{% end %}

The mean is over the set of ages {% inline_math() %}\{0,1,\dots, 122\}{% end %}.
This mean can be maximized when {% inline_math() %}i = 122{% end %} and {% inline_math() %}\vec{x} = 0{% end %} (there are some
small issues with the resulting count being negative which I will ignore), where
the mean is {% inline_math() %}1{% end %}, and thus the sensitivity is 123, as expected.
I get the impression this is essentially the same computation you would do in
the “standard” framework though.

# Potential extension

One application of this representation is to the development of a *sensitivity calculus*.
Here, “calculus” means a framework for calculating things.
One reason differential calculus has been so successful is that derivatives
give a (mechanically) simple way to do computations with complex functions.
In particular, as derivatives behave well with respect to:

1. Sums
2. Products
3. Quotients
4. Composition

One can usually compute the derivative of an arbitrary function in terms of the
above “rules”, along with the knowledge of some “simple” derivatives.
By framing sensitivity in terms of derivatives, there is a hope that one could
derive such a set of rules for *discrete derivatives*.
This could “automate” the computation of {% inline_math() %}\nabla f{% end %} in sensitivity analysis,
by giving a way to write {% inline_math() %}\nabla f{% end %} as an expression in (known) “simple”
derivatives.

Of course, sensitivity analysis still requires computing the operator norm of
this expression.
The operator norm is sub-additive and sub-multiplicative, which one can leverage
to get an *upper bound* on the sensitivity in terms of the sensitivities of the
aforementioned “simple” derivatives.
This upper bound is potentially loose though, which would hurt the applicability
of this method.
If the upper bound is tolerable, this should be relatively easy to program.

Unfortunately, the above reasoning seems to be erronous.
I’ve written up some details [here](@/blog/sensitivity-calculus.md), but “short story” is that the chain rule one can derive involves terms of the form:

{% display_math() %}f(g(n) + g'(n)){% end %}

Its unclear how to upper bound the {% inline_math() %}\ell_p{% end %} norm of this, which would be
required to derive even (loose) upper bounds on the operator norm.
Note that for “continuous” calculus the chain rule has terms of the form:

{% display_math() %}f'(g(n))g'(n){% end %}

So for a sub-multiplicative norm one could hope to get some upper bounds.
Feel free to read the writeup for more details, but as it ends in “failure” it
is likely not very interesting.
