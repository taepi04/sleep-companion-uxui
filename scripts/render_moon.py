"""아비터 히어로용 사실적 초승달 렌더러.

구(球) 위에 3D 노이즈로 달의 바다(어두운 평원)와 미세 질감을 만들고,
크기 분포가 다른 크레이터 수천 개를 높이 지도로 새긴 뒤,
달 표면 반사 모델(Lommel–Seeliger + Lambert)로 뒤쪽 비스듬한 빛을 받아 초승달이 되게 한다.
어두운 면에는 은은한 지구조(earthshine)만 남긴다. 결과는 투명 배경 RGBA.
"""
import sys

import numpy as np
from PIL import Image

N = int(sys.argv[1]) if len(sys.argv) > 1 else 1400
OUT = sys.argv[2] if len(sys.argv) > 2 else 'moon.png'
SEED = 7
rng = np.random.default_rng(SEED)

R = N * 0.36  # 달 반지름(px) — 대기광이 잘리지 않도록 넉넉한 여백
c = (N - 1) / 2
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
x = (xx - c) / R
y = -(yy - c) / R  # 위쪽이 +
r2 = x * x + y * y
inside = r2 <= 1.0
z = np.sqrt(np.clip(1 - r2, 0, 1))

# 구 좌표를 살짝 돌려 보이는 면의 지형을 고른다
def rot(ax, ay, az):
    cx, sx = np.cos(ax), np.sin(ax)
    cy, sy = np.cos(ay), np.sin(ay)
    cz, sz = np.cos(az), np.sin(az)
    Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return Rz @ Ry @ Rx

M = rot(0.35, -0.6, 0.2).astype(np.float32)
P = np.stack([x, y, z], -1) @ M.T  # 구 표면의 3D 좌표 (회전된 텍스처 공간)


# ── 3D value noise ──────────────────────────────────────────────
PERM = rng.permutation(4096).astype(np.int64)
VALS = rng.random(4096).astype(np.float32)


def _hash(ix, iy, iz):
    return VALS[(PERM[(PERM[(ix & 4095)] + iy) & 4095] + iz) & 4095]


def vnoise(p):
    f = np.floor(p)
    t = p - f
    t = t * t * (3 - 2 * t)
    i = f.astype(np.int64)
    ix, iy, iz = i[..., 0], i[..., 1], i[..., 2]
    tx, ty, tz = t[..., 0], t[..., 1], t[..., 2]
    def L(a, b, w):
        return a + (b - a) * w
    c000 = _hash(ix, iy, iz); c100 = _hash(ix + 1, iy, iz)
    c010 = _hash(ix, iy + 1, iz); c110 = _hash(ix + 1, iy + 1, iz)
    c001 = _hash(ix, iy, iz + 1); c101 = _hash(ix + 1, iy, iz + 1)
    c011 = _hash(ix, iy + 1, iz + 1); c111 = _hash(ix + 1, iy + 1, iz + 1)
    return L(L(L(c000, c100, tx), L(c010, c110, tx), ty), L(L(c001, c101, tx), L(c011, c111, tx), ty), tz)


def fbm(p, octaves, base, gain=0.5, lac=2.03):
    out = np.zeros(p.shape[:-1], np.float32)
    amp, freq, norm = 1.0, base, 0.0
    for k in range(octaves):
        out += amp * vnoise(p * freq + 17.3 * k)
        norm += amp
        amp *= gain
        freq *= lac
    return out / norm


Pi = P[inside]

# ── 알베도: 달의 바다 + 미세 얼룩 ────────────────────────────────
maria_n = fbm(Pi, 5, 1.35)
maria = np.clip((maria_n - 0.46) / 0.12, 0, 1)
maria = maria * maria * (3 - 2 * maria)
mottle = fbm(Pi, 5, 9.0)
albedo = 0.82 - 0.42 * maria + 0.10 * (mottle - 0.5)

# ── 높이: 거친 표면 ──────────────────────────────────────────────
h = np.zeros(N * N, np.float32)
h_in = 0.010 * (fbm(Pi, 6, 14.0) - 0.5) + 0.004 * (fbm(Pi, 3, 60.0) - 0.5)
h[inside.ravel()] = h_in
h = h.reshape(N, N)
alb = np.zeros(N * N, np.float32)
alb[inside.ravel()] = albedo
alb = alb.reshape(N, N)

# ── 크레이터 ──────────────────────────────────────────────────────
Minv = M.T  # 텍스처 공간 → 화면 공간
n_craters = 4200
u = rng.random(n_craters)
radii = np.clip(0.0032 * u ** (-1 / 1.12), 0.0032, 0.13)  # 각반지름(rad), 작은 것이 훨씬 많음
centers = rng.normal(size=(n_craters, 3)).astype(np.float32)
centers /= np.linalg.norm(centers, axis=1, keepdims=True)
fresh = rng.random(n_craters) < 0.06  # 밝은 광조(ray)를 가진 젊은 크레이터

order = np.argsort(-radii)  # 큰 것 먼저 → 작은 것이 위에 겹침
for k in order:
    rr = float(radii[k])
    cs = Minv @ centers[k]  # 화면 공간 중심
    if cs[2] < -0.15:
        continue
    px, py = c + cs[0] * R, c - cs[1] * R
    ext = (2.6 * rr + 0.02) * R
    x0, x1 = int(max(0, px - ext)), int(min(N, px + ext + 1))
    y0, y1 = int(max(0, py - ext)), int(min(N, py + ext + 1))
    if x0 >= x1 or y0 >= y1:
        continue
    sub_in = inside[y0:y1, x0:x1]
    if not sub_in.any():
        continue
    sub = P[y0:y1, x0:x1]
    cosang = np.clip(sub @ centers[k], -1, 1)
    d = np.arccos(cosang) / rr
    depth = 0.22 * rr
    prof = np.where(
        d < 1.0,
        depth * (d * d - 1.0) * (1 - 0.3 * np.clip((d - 0.7) / 0.3, 0, 1)),  # 사발 모양
        0.0,
    )
    rim = 0.24 * depth * np.exp(-((d - 1.0) / 0.16) ** 2)
    ejecta = 0.06 * depth * np.exp(-np.clip(d - 1.0, 0, None) * 2.2) * (d > 1.0)
    if rr > 0.05:  # 큰 크레이터는 중앙 봉우리
        prof += 0.35 * depth * np.exp(-(d / 0.18) ** 2)
    h[y0:y1, x0:x1] += np.where(sub_in, prof + rim + ejecta, 0)
    # 크레이터 바닥은 살짝 어둡게, 젊은 크레이터 둘레는 밝게
    a = np.where(d < 0.9, -0.05 * (rr / 0.05) ** 0.3, 0)
    if fresh[k]:
        a = a + 0.16 * np.exp(-np.clip(d - 0.9, 0, None) * 1.6) * (d < 4)
    alb[y0:y1, x0:x1] += np.where(sub_in, a, 0)

# ── 법선 · 조명 ───────────────────────────────────────────────────
h = np.where(inside, h, 0)
gy, gx = np.gradient(h)
# 가장자리(시선과 거의 평행한 곳)에서는 요철을 줄여 테두리 번쩍임을 막는다
limb = np.clip((z - 0.03) / 0.22, 0, 1)
gx *= limb; gy *= limb
bump = 0.75 * R
nx = x - gx * bump
ny = y + gy * bump
nz = z.copy()
nl = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
nx, ny, nz = nx / nl, ny / nl, nz / nl

L = np.array([-0.80, -0.30, -0.52], np.float32)  # 왼쪽 아래 뒤편에서 오는 햇빛 → 초승달
L /= np.linalg.norm(L)
mu0 = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, None)
mu = np.clip(nz, 0, None)
ls = mu0 / (mu0 + mu + 0.08)  # Lommel–Seeliger
lam = mu0
I = np.clip(alb, 0.05, 1.2) * (1.55 * ls + 0.35 * lam)

# 터미네이터를 아주 부드럽게
base_mu0 = np.clip(x * L[0] + y * L[1] + z * L[2], -1, 1)
soft = np.clip((base_mu0 + 0.10) / 0.16, 0, 1)
I *= soft * soft * (3 - 2 * soft)

# 지구조: 어두운 면이 아주 희미하게 보인다
earth = 0.016 * np.clip(alb, 0, 1) * (0.4 + 0.6 * z)

# ── 색 보정: 실버 블루 · 문라이트 ──────────────────────────────────
def srgb2lin(c):
    c = np.asarray(c, np.float32) / 255
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def lin2srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


stops = [
    (0.00, srgb2lin([14, 22, 40])),
    (0.10, srgb2lin([46, 60, 86])),
    (0.32, srgb2lin([116, 134, 162])),
    (0.62, srgb2lin([188, 204, 224])),
    (0.85, srgb2lin([224, 233, 245])),
    (1.10, srgb2lin([246, 249, 253])),
]


def ramp(v):
    out = np.zeros(v.shape + (3,), np.float32)
    v = np.clip(v, 0, stops[-1][0])
    for (a, ca), (b, cb) in zip(stops[:-1], stops[1:]):
        m = (v >= a) & (v <= b)
        t = ((v - a) / (b - a))[m][:, None]
        out[m] = ca + (cb - ca) * t
    return out


col = ramp(I * 0.92)
# 어두운 면 색 (깊은 네이비 + 지구조)
dark = srgb2lin([20, 30, 52])[None, None, :] * (0.55 + 0.45 * z)[..., None] + earth[..., None] * srgb2lin([150, 175, 210])
w = np.clip(I * 6, 0, 1)[..., None]
col = dark * (1 - w) + col * w

# 밝은 가장자리의 푸른 빛
rim = (np.clip(1 - mu, 0, 1) ** 3.2) * np.clip(base_mu0 * 2.2, 0, 1) * inside
col += rim[..., None] * srgb2lin([168, 199, 232]) * 0.35

rgb = lin2srgb(col)

# ── 알파: 가장자리 안티앨리어싱 + 어두운 면은 반투명 ─────────────────
edge = np.clip((1 - np.sqrt(r2)) * R + 0.5, 0, 1)
lum = I
alpha = edge * np.clip(0.16 + lum * 3.2, 0, 1)
alpha[~inside] = 0

# 밝은 쪽 가장자리 바깥으로만 번지는 대기 빛 (어두운 면 테두리는 빛나지 않게)
rr_ = np.sqrt(r2)
dout = np.clip(rr_ - 1.0, 0, None)
dirx, diry = x / (rr_ + 1e-6), y / (rr_ + 1e-6)
facing = np.clip((dirx * L[0] + diry * L[1]) / np.hypot(L[0], L[1]), 0, 1) ** 1.6
halo = np.exp(-dout / 0.045) * facing * (rr_ > 1.0)
halo += np.exp(-dout / 0.14) * facing * 0.35 * (rr_ > 1.0)
glow_rgb = srgb2lin([168, 199, 232])
win = np.clip((1.0 / 0.36 * 0.5 - rr_) / 0.25, 0, 1)  # 이미지 가장자리에서 0이 되도록
ga = np.clip(halo * 0.55 * win * win, 0, 0.6)
# 원 바깥 픽셀: 색 = 글로우, 알파 = 글로우 세기 / 안쪽 경계는 그대로
out = ~inside
rgb[out] = lin2srgb(glow_rgb)[None, :]
alpha = np.where(out, ga + (1 - ga) * alpha, alpha)

img = np.dstack([rgb * 255, alpha[..., None] * 255]).astype(np.uint8)
im = Image.fromarray(img, 'RGBA')
im.save(OUT)
print('saved', OUT, im.size)
