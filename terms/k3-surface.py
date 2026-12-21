"""Draw the two surfaces beside the definition of a K3 surface.

    uv run --with numpy --with pillow --with sympy python k3-surface.py

k3-surface.webp shows the real points of F = (x^2 + y^2 + z^2 - 13/10 w^2)^2 - 29/17 pqrs - w^4/25 = 0 with the planes
    p = w + x + y + z,  q = w + x - y - z,  r = w - x + y - z,  s = w - x - y + z
at w = 1, inside a ball. Without the last term it is a Kummer surface, whose sixteen nodes are real. The last term opens
the nodes. The script checks that F is smooth: modulo 10007 its partial derivatives have no common zero in
projective space over the algebraic closure, and a surface that is smooth modulo a prime is smooth over the complex
numbers. A smooth quartic in projective space is a K3 surface.

k3-paper.webp shows the quartic of the paper, 20 p_4(u) = 13 p_2(u)^2 on u_1 + ... + u_5 = 0. Its real points are only
its five nodes. The picture takes u_1 = a + bi, u_2 = a - bi, u_3 = c + di, u_4 = c - di and u_5 = 1, so a + c = -1/2.
The equation stays real, and the coordinates of the picture are a + 1/4, b and d. The slice is bounded: at u_5 = 0, with
A = a^2, s = b^2, t = d^2 and S = s + t, the form 20 p_4 - 13 p_2^2 is -(128 A^2 + 32 AS + 12 S^2 + 80 st) < 0. The node
[1:1:1:1:-4] is at the origin.
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
from PIL import Image

PRIME = 10007
SIZE, OVER = 480, 2


def quartic(x, y, z, w, radius, planes, opening):
    tetrahedron = (w + x + y + z) * (w + x - y - z) * (w - x + y - z) * (w - x - y + z)
    return (x**2 + y**2 + z**2 - radius * w**2) ** 2 - planes * tetrahedron - opening * w**4


def smooth():
    from sympy import Poly, groebner, symbols
    v = symbols('x y z w')
    inverse = lambda k: pow(k, -1, PRIME)
    form = Poly(quartic(*v, 13 * inverse(10), 29 * inverse(17), inverse(25)), *v, modulus=PRIME)
    basis = groebner([form.diff(t).as_expr() for t in v], *v, modulus=PRIME, order='grevlex')
    # Finitely many common zeros in affine four-space, so only the origin, since the derivatives are homogeneous.
    return form.total_degree() % PRIME and basis.is_zero_dimensional


def example(p):
    return quartic(p[..., 0], p[..., 1], p[..., 2], 1.0, 13 / 10, 29 / 17, 1 / 25)


def paper(p):
    b, d = p[..., 1], p[..., 2]
    pairs = (p[..., 0] - 1 / 4, b), (-p[..., 0] - 1 / 4, d)
    p2 = 1 + sum(2 * a**2 - 2 * b**2 for a, b in pairs)
    p4 = 1 + sum(2 * a**4 - 12 * a**2 * b**2 + 2 * b**4 for a, b in pairs)
    return 20 * p4 - 13 * p2**2


def unit(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)


def draw(value, BALL, view, name):
    n = SIZE * OVER
    view = unit(np.array(view))
    right = unit(np.cross([0, 0, 1.0], view))
    up = np.cross(view, right)
    u = np.linspace(-BALL * 1.01, BALL * 1.01, n)
    across = u[None, :, None] * right + u[::-1][:, None, None] * up
    inside = (across**2).sum(-1) < BALL**2
    base = across[inside]
    depth = np.sqrt(BALL**2 - (base**2).sum(-1))

    # March from the front of the ball to the first change of sign, then bisect.
    COUNT = 500
    at = lambda t: base + (depth * (1 - 2 * t))[:, None] * view
    found = np.full(len(base), np.nan)
    start = value(at(np.zeros(len(base))))
    active = np.arange(len(base))
    for k in range(1, COUNT + 1):
        now = value(base[active] + (depth[active] * (1 - 2 * k / COUNT))[:, None] * view)
        crossed = start[active] * now <= 0
        found[active[crossed]] = (k - 1) / COUNT
        active = active[~crossed]
    hit = ~np.isnan(found)
    base, depth, start = base[hit], depth[hit], start[hit]
    lo, hi = found[hit], found[hit] + 1 / COUNT
    for _ in range(30):
        mid = (lo + hi) / 2
        before = value(at(mid)) * start > 0
        lo, hi = np.where(before, mid, lo), np.where(before, hi, mid)
    p = at(lo)
    step = 1e-4
    normal = unit(np.stack([value(p + step * e) - value(p - step * e) for e in np.eye(3)], -1))
    normal *= np.sign(normal @ view)[:, None]

    light = np.clip(normal @ unit(view + 0.75 * up - 0.75 * right), 0, 1)
    facing = np.clip(normal @ view, 0, 1)
    gloss = np.clip(normal @ unit(2 * view + 0.75 * up - 0.75 * right), 0, 1) ** 24
    tone = (0.06 + 0.94 * light**1.15)[:, None]
    colour = (1 - tone) * np.array([24, 50, 94]) + tone * np.array([176, 198, 226]) + 34 * gloss[:, None]
    colour *= (0.6 + 0.4 * np.clip(facing / 0.25, 0, 1))[:, None]

    image = np.zeros((n * n, 4))
    cells = np.flatnonzero(inside.ravel())[hit]
    image[cells, :3], image[cells, 3] = colour.clip(0, 255), 255
    # Average with the alpha as weight, so that the edge has no dark fringe.
    image = image.reshape(SIZE, OVER, SIZE, OVER, 4)
    alpha = image[..., 3:].sum((1, 3))
    rgb = (image[..., :3] * image[..., 3:]).sum((1, 3)) / np.maximum(alpha, 1)
    out = np.concatenate([rgb, alpha / OVER**2], -1).round().clip(0, 255).astype(np.uint8)
    picture = Image.fromarray(out, 'RGBA')
    picture = picture.crop(picture.getbbox())
    picture.save(Path(__file__).with_name(name), quality=86, method=6)
    print(name, picture.size)


if __name__ == '__main__':
    with ProcessPoolExecutor(3) as pool:
        check = pool.submit(smooth)
        for job in [pool.submit(draw, example, 2.6, [0.62, -0.38, 0.52], 'k3-surface.webp'),
                    pool.submit(draw, paper, 3.4, [0.8, -0.3, 0.4], 'k3-paper.webp')]:
            job.result()
        if not check.result():
            raise SystemExit('The quartic is singular modulo the prime')
