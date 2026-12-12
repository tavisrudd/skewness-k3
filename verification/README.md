# Certifying the last power of two

The comparison concerns the density $d$ at zero of unadjusted skewness for six
independent observations from the same nondegenerate normal distribution.
Write $D=P^{1/4}/\sqrt{640}$ for the proposed Gamma value. From the repository
root, with CPython 3.14.3 and its standard library, run

```sh
sha256sum -c verification/SHA256SUMS
python3 verification/bound.py --check
```

The second command prints `Skewness density bound verified` only if it reproduces
`bound.json` byte for byte and all assertions pass. Omit `--check` to regenerate
the certificate. The script (4,419 bytes) and certificate (487 bytes) have
SHA-256 digests in `SHA256SUMS`. There are no random choices or input files.

## What the intervals measure

On the unit sphere of the sum-zero subspace of ℝ⁵, put
$Q=(13-20\sum u_i^4)/8$ and $z=1-4Q/5$. The integrand separates into the
first 40 terms of a geometric series and the remainder $z^{40}/Q$.
The script uses exact Gaussian moments for the polynomial. It checks the
first two nonconstant moments of $\sum u_i^4$ by direct Gaussian pairings.
For the remainder, it integrates bounds over ten caps with sine radius 9/20
on 900 equal radial intervals, and adds an upper bound off the caps.

| JSON row | Enclosed quantity |
|---|---|
| `poly` | Mean of the first 40 terms, including the factor 4/5 |
| `tail` | Mean of the remainder |
| `density` | Sum of these means multiplied by √5/8 |
| `P_quarter_over_sqrt640` | $D$, from four eta products |
| `ratio_24` | $(d/D)^{24}$ |

For the eta products the script encloses π between 3.14159265 and 3.14159266,
uses integer square roots, and bounds the exponential series after degree 120
by a geometric majorant. All rounding is outwards to rational endpoints.

The last interval lies strictly between 1/2 and 2. If the ratio to the 24th
power is $2^k$ with integral $k$, then $k=0$. This implication accounts for
the `k` field. The execution relies on Python integer and rational arithmetic.
It checks the finite inequalities given the analytic estimates. The reductions
to the two integrals, the estimates themselves and the arithmetic restriction
on the ratio require mathematical proof.
