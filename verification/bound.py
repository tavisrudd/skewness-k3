"""Exact rational isolation of the dyadic power in the central skewness density."""
from fractions import Fraction as F
from math import comb, factorial, isqrt
from pathlib import Path
import argparse
import json

N = 40
ONE = F(1)
PI_LO, PI_HI = F(314159265, 10**8), F(314159266, 10**8)
BASE = 10**10


def down(x):
    return F((x * BASE).__floor__(), BASE)


def up(x):
    return -down(-x)


def root(x, k=2):
    y = x * BASE**k
    n = y.numerator // y.denominator
    a = isqrt(n) if k == 2 else isqrt(isqrt(n))
    assert k in (2, 4) and a**k <= y < (a+1)**k
    return F(a, BASE), F(a+1, BASE)


def double_fact(j):
    return factorial(2*j) // (2**j * factorial(j))


def gaussian_moments(n):
    # Conditional formal mean T for independent variance-one normals.
    single = [[comb(4*k, 2*j) * double_fact(2*k-j)
               for j in range(2*k+1)] for k in range(n+1)]
    rows = single
    for _ in range(4):
        out = [[0]*(2*k+1) for k in range(n+1)]
        for k in range(n+1):
            for a in range(k+1):
                scale = comb(k, a)
                for i, x in enumerate(rows[a]):
                    weight = scale*x
                    for j, y in enumerate(single[k-a]):
                        out[k][i+j] += weight*y
        rows = out
    moments = []
    for k, row in enumerate(rows):
        value = sum(F((-1)**j * double_fact(j)*x, 5**j)
                    for j, x in enumerate(row))
        moments.append(value / (4**k * factorial(2*k+1)))
    assert moments[:2] == [1, F(2, 5)]
    # Check the second moment by pairing two fourth powers directly.
    variance, covariance = F(4, 5), -F(1, 5)
    pair = (9*variance**4 + 72*variance**2*covariance**2
            + 24*covariance**4)
    assert moments[2] == (5*105*variance**4 + 20*pair)/(16*120)
    return moments


def polynomial():
    m = gaussian_moments(N)
    z = [sum(comb(n, j)*2**j*F(-3, 10)**(n-j)*m[j]
             for j in range(n+1)) for n in range(N+1)]
    assert all(0 < b <= a for a, b in zip(z, z[1:]))
    return F(4, 5)*sum(z[:N])


def remainder():
    def phi(r, u):
        assert u > 0 and 0 <= 2*r*r*u < 1
        return (1-2*r*r*u)**N/u

    lower = upper = 0
    for j in range(900):
        a, b = F(j, 2000), F(j+1, 2000)
        lower += down(phi(b, ONE))
        c = 1-F(11, 10)*b*b
        h = F(13, 20)*b
        upper += up((1+b*b)*(phi(a, c-h)+phi(a, c+h))/2)
    outside = 4*F(4, 5)**N
    return 8*lower/(2000*PI_HI), 8*upper/(2000*PI_LO)+outside


def exp_negative(x):
    # Inverse of a positive Taylor sum with geometric remainder.
    assert 0 < x < 40
    term = total = ONE
    for j in range(1, 121):
        term *= x/j
        total += term
    error = term*x/(121-x)
    return down(1/(total+error)), up(1/total)


def gamma_scale():
    # Fourth root of P / 640^2 using Chowla-Selberg.
    lo, hi = root(30)
    bot = (4*PI_LO)**4 * 120**2 * 30 / 640**2
    top = (4*PI_HI)**4 * 120**2 * 30 / 640**2
    for a in (1, 2, 3, 5):
        x, y = PI_LO*lo/a, PI_HI*hi/a
        q_lo, q_hi = exp_negative(2*y)[0], exp_negative(2*x)[1]
        assert q_hi < F(1, 500)
        # Product >= 1 - sum(q^n), and product <= 1 - q.
        bot *= exp_negative(y/3)[0]*(1-q_hi/(1-q_hi))**4
        top *= exp_negative(x/3)[1]*(1-q_lo)**4
    return root(bot, 4)[0], root(top, 4)[1]


def generate():
    poly = polynomial()
    t0, t1 = remainder()
    d0, d1 = root(5)[0]*(poly+t0)/8, root(5)[1]*(poly+t1)/8
    g0, g1 = gamma_scale()
    bounds = {"poly": (poly, poly), "tail": (t0, t1),
              "density": (d0, d1), "P_quarter_over_sqrt640": (g0, g1),
              "ratio_24": ((d0/g1)**24, (d1/g0)**24)}
    result = {key: [str(down(x)), str(up(y))]
              for key, (x, y) in bounds.items()}
    left, right = map(F, result["ratio_24"])
    assert F(1, 2) < left <= right < 2, result
    return json.dumps({"N": N, "bounds": result, "k": 0},
                      sort_keys=True, indent=2) + "\n"


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Requires assertions")
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    path = Path(__file__).with_suffix(".json")
    encoded = generate().encode("ascii")
    if args.check:
        assert path.read_bytes() == encoded
        print("Skewness density bound verified")
    else:
        path.write_bytes(encoded)
