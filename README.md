# A K3 Period for the Density of Sample Skewness at Zero

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25111166-blue.svg)](https://doi.org/10.5281/zenodo.25111166) · Originally published 2026-12-12 ([10.5281/zenodo.25111167](https://doi.org/10.5281/zenodo.25111167))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/skewness-k3/main.pdf) · [Visual companion (PDF)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf) · [TeX source](main.tex) · [Verification guide](verification/README.md)

**How often do six independent draws from the same normal distribution give a sample with almost no skewness?**

The sampling law of skewness has been studied since Fisher's work in 1930. For six observations the density of unadjusted skewness has a corner at zero. We prove that its height is 0.68910… and evaluate it exactly in terms of Gamma values at fractions with denominator 120. This gives a local benchmark for approximations to the sampling law. We identify a cycle on a K3 surface and compare its period with elliptic periods. This comparison leaves a discrete ambiguity in the scale, which a certified interval resolves. As a consequence, the central density is transcendental and algebraically independent of π; assuming the Hodge-cocharacter degree theorem for effective Kontsevich–Zagier periods, its minimal π-clearing exponent is one.

## Visual companion

Six plates follow the proof from a centered sample to the one power of two that fits the final interval. The captions distinguish exact sections from schematic views. The [PDF](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf) contains the same pages. The [manuscript](https://tavisrudd.github.io/skewness-k3/main.pdf) gives the proofs and the hypotheses behind the comparisons.

[![Cover showing how a narrow window around zero measures the height of the density](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="128" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="128" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="128" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="128" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="128" alt="Go to proof plate 5"></a>
<a href="https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=7"><img src="visual_proof/pages/page-7.png" width="128" alt="Go to proof plate 6"></a>
</p>

<details>
<summary><strong>Show or hide all 6 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. Centering and normalizing six observations, then following a level through a critical point](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. A signed pentagon parametrizes the Segre cubic and an exact plane section shows a zero line of the quartic](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. A blowup separates directions and a tube turns the real integral into a K3 period](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. Five unit intersections give square three halves, leaving just two opposite lattice points](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. Two pairs of elliptic curves and a comparison of differentials determine all odd valuations](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=6)

<a id="proof-plate-6" name="proof-plate-6"></a><a name="user-content-proof-plate-6"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 6. Independent rational bounds put the ratio to the twenty-fourth power strictly between one half and two](visual_proof/pages/page-7.png)](https://tavisrudd.github.io/skewness-k3/visual_proof/skewness_visual_proof.pdf#page=7)

</details>

## The idea in brief

For six independent draws from a common nondegenerate normal distribution, use $m_j=\frac16\sum_{i=1}^6(X_i-\bar X)^j$ and $G=m_3/m_2^{3/2}$. With χ the Kronecker character of discriminant −120, the exact height is

$$
d=f_G(0)=\frac{1}{\sqrt{640}}\left(\prod_{a=1}^{119}\Gamma(a/120)^{\chi(a)}\right)^{1/4}.
$$

The probability of $|G|<h$ is $2hd+o(h)$ as the tolerance $h$ tends to zero. The density falls away from its center with one-sided slopes of magnitude 5/12. These quantities give a local test for approximations to the sampling distribution.

The zero-skewness condition cuts out a cubic. Parametrizing it gives an integral whose denominator vanishes in five projective directions. Each contributes one intersection to the calculation of the period. Once the cycle is known, the remaining question is how to normalize the differential.

## Where four of the ten nodes occur in synchronization

At a critical centered sample of zero skewness, three observations have one sign and three have the opposite sign, all with equal magnitude. Identifying opposite samples gives ten nodes. Require the last two observations to agree and choose their sign positive. The remaining positive observation can occupy any of four positions.

In [The Energy Barrier to Synchrony in a Split Square of Kuramoto Oscillators](https://github.com/tavisrudd/kuramoto-split-square-barrier), the part of this section where the common coordinate is nonzero gives the critical energy surface for the three rescaled rotations. Its four nodes are the four limiting saddles. The density calculation here also needs the smooth part of the cubic.

## Verification

From the repository root, `make verify` checks the hashes and reproduces the rational certificate with Python. The [verification guide](verification/README.md) explains the analytic inputs. With Nix flakes enabled, `make check` also rebuilds both PDFs and the seven embedded pages in a temporary directory and compares the bytes with the tracked files. The [companion source](visual_proof/skewness_visual_proof.tex) contains the vector drawings.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *A K3 Period for the Density of Sample Skewness at Zero*, December 2026, DOI [10.5281/zenodo.25111166](https://doi.org/10.5281/zenodo.25111166).

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
