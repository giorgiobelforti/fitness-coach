"""Generate app icons (dumbbell on a gradient) into public/icons."""
from PIL import Image, ImageDraw
import sys, os

out = sys.argv[1]
os.makedirs(out, exist_ok=True)
S = 1024
img = Image.new("RGB", (S, S))
top, bot = (34, 197, 140), (14, 116, 144)
d = ImageDraw.Draw(img)
for y in range(S):
    t = y / S
    d.line([(0, y), (S, y)], fill=tuple(int(top[i] * (1 - t) + bot[i] * t) for i in range(3)))
w = (255, 255, 255)
cy = S // 2
# bar
d.rounded_rectangle([250, cy - 32, 774, cy + 32], radius=30, fill=w)
# plates (inner tall, outer shorter) each side
for x0, x1, h in [(250, 330, 200), (180, 240, 140), (694, 774, 200), (784, 844, 140)]:
    d.rounded_rectangle([x0, cy - h, x1, cy + h], radius=28, fill=w)
for size, name in [(180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
    img.resize((size, size), Image.LANCZOS).save(os.path.join(out, name))
print("ok")
