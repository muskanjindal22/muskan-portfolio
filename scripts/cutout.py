"""Background removal for the hero portrait (the only extra edit besides crop and light tone).

Removes the plain wall behind Muskan so the photo can sit on a colour panel.
The person (face, skin, hair, body, clothing) is untouched: the mask is
applied to the same tone-corrected master the rest of the site uses.

Setup:  python3 -m venv .venv && .venv/bin/pip install "rembg[cpu]" pillow
Run:    .venv/bin/python scripts/cutout.py   (after `npm run portrait`)
"""
from PIL import Image
from rembg import new_session, remove

SRC = "_assets/IMG_1606.jpg"           # original, never modified
MASTER = "src/assets/portrait.jpg"     # tone-corrected master (same size)
OUT = "src/assets/portrait-cut.png"

mask = remove(Image.open(SRC), session=new_session("birefnet-portrait"), only_mask=True)
master = Image.open(MASTER).convert("RGBA")
assert master.size == mask.size, (master.size, mask.size)
master.putalpha(mask)

left, top, right, bottom = master.getbbox()
pad = 24
box = (max(0, left - pad), max(0, top - pad), min(master.width, right + pad), master.height)
master.crop(box).save(OUT, optimize=True)
print("saved", OUT, box)
