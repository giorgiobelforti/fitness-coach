"""Manichino di posa (vista 3/4) per guidare Nano Banana: genera worker/src/poses/<nome>.png.
Uso: python3 tools/pose/manichino.py   (richiede Pillow). Nessun dato personale: è un disegno."""
import math, os
from PIL import Image, ImageDraw, ImageFilter

W, H = 1376, 768
S = 420  # pixel per metro

# Squat profondo high-bar, coordinate 3D in metri: x = destra dell'atleta, y = su, z = avanti.
DEEP_SQUAT = {
    'ankle': (0.17, 0.08, 0.00), 'toe': (0.25, 0.03, 0.17), 'heel': (0.15, 0.03, -0.06),
    'knee': (0.25, 0.46, 0.30), 'hip': (0.13, 0.33, -0.16),
    'shoulder': (0.20, 0.79, 0.14), 'elbow': (0.31, 0.66, -0.03), 'hand': (0.29, 0.84, 0.04),
    'neck': (0.0, 0.84, 0.15), 'head': (0.0, 0.97, 0.24), 'pelvis': (0.0, 0.35, -0.15),
    'bar_y': 0.845, 'bar_z': 0.06,
}

def proj(p, yaw=math.radians(40)):
    x, y, z = p
    sx = x * math.cos(yaw) - z * math.sin(yaw)
    depth = x * math.sin(yaw) + z * math.cos(yaw)
    return (W / 2 + sx * S, H - 60 - y * S, depth)

def mirror(p):
    return (-p[0], p[1], p[2])

def draw(pose, name):
    img = Image.new('RGB', (W, H), (232, 232, 230))
    d = ImageDraw.Draw(img)
    d.rectangle([0, H - 90, W, H], fill=(70, 70, 72))
    segs = []
    for side in (1, -1):
        f = (lambda p: p) if side == 1 else mirror
        P = {k: f(v) for k, v in pose.items() if isinstance(v, tuple)}
        segs += [(P['ankle'], P['knee'], 44), (P['knee'], P['hip'], 58), (P['heel'], P['toe'], 26), (P['ankle'], P['heel'], 26),
                 (P['shoulder'], P['elbow'], 24), (P['elbow'], P['hand'], 20)]
    L = {k: v for k, v in pose.items() if isinstance(v, tuple)}
    hipR, hipL = L['hip'], mirror(L['hip'])
    shR, shL = L['shoulder'], mirror(L['shoulder'])
    segs += [(hipR, hipL, 46), (shR, shL, 40), (L['pelvis'], L['neck'], 95), (L['neck'], L['head'], 22)]
    # bilanciere e dischi
    bar = [((-1.05, pose['bar_y'], pose['bar_z']), (1.05, pose['bar_y'], pose['bar_z']), 9)]
    items = []
    for a, b, w in segs:
        pa, pb = proj(a), proj(b)
        items.append(((pa[2] + pb[2]) / 2, 'seg', pa, pb, w))
    for sgn in (1, -1):
        c = proj((sgn * 0.82, pose['bar_y'], pose['bar_z']))
        items.append((c[2] + (0.3 if sgn > 0 else -0.3), 'plate', c))
    pa, pb = proj(bar[0][0]), proj(bar[0][1])
    items.append((0.05, 'seg', pa, pb, 9))
    h = proj(L['head'])
    items.append((h[2], 'head', h))
    for it in sorted(items, key=lambda t: t[0]):
        shade = int(150 + 60 * max(-1, min(1, it[0] * 2)))
        col = (shade, shade, shade + 4)
        if it[1] == 'seg':
            _, _, pa, pb, w = it
            if w == 9:
                col = (60, 60, 64)
            d.line([pa[:2], pb[:2]], fill=col, width=w)
            for p in (pa, pb):
                r = w / 2
                d.ellipse([p[0] - r, p[1] - r, p[0] + r, p[1] + r], fill=col)
        elif it[1] == 'plate':
            c = it[2]
            rx, ry = 0.225 * S * math.sin(math.radians(40)), 0.225 * S
            d.ellipse([c[0] - rx, c[1] - ry, c[0] + rx, c[1] + ry], fill=(40, 40, 44))
        else:
            c = it[2]
            d.ellipse([c[0] - 38, c[1] - 48, c[0] + 38, c[1] + 48], fill=col)
    img = img.filter(ImageFilter.SMOOTH)
    out = os.path.join(os.path.dirname(__file__), '..', '..', 'worker', 'src', 'poses')
    os.makedirs(out, exist_ok=True)
    img.save(os.path.join(out, name + '.png'), optimize=True)
    img.convert('L').quantize(16).save(os.path.join(out, name + '.min.png'), optimize=True)

if __name__ == '__main__':
    draw(DEEP_SQUAT, 'back-squat-bottom')
    # file TypeScript importato dal Worker (worker/src/poses.ts)
    import base64
    src = os.path.join(os.path.dirname(__file__), '..', '..', 'worker', 'src')
    b64 = base64.b64encode(open(os.path.join(src, 'poses', 'back-squat-bottom.min.png'), 'rb').read()).decode()
    open(os.path.join(src, 'poses.ts'), 'w').write(
        "// Generato da tools/pose/manichino.py: manichini di posa (PNG in base64) per guidare Nano Banana.\n"
        "// Nessun dato personale: sono disegni.\n"
        f"export const POSES: Record<string, string> = {{\n  'back-squat-bottom': '{b64}',\n}};\n")
