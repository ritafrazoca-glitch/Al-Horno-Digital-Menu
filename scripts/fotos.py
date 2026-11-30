"""Gera as fotos do site em WebP, com vários tamanhos.

Uso:  python3 -I scripts/fotos.py "<pasta com as fotos originais>"

Cada foto é recortada para o formato indicado (só recorte e redimensionamento:
as cores ficam iguais às do original) e guardada em public/img/<nome>-<largura>.webp.
Para acrescentar a foto de um sabor, junte uma linha a FOTOS com o nome
"sabor-<código>" (ex.: "sabor-T") e indique o mesmo nome no campo `photo` em src/data.ts.
"""
import os
import sys

from PIL import Image, ImageOps

# nome: (ficheiro original, proporção (l, a), centro x, centro y, zoom, larguras)
# centro em fração da imagem (0–1); zoom 1 = o maior recorte possível com essa proporção.
FOTOS = {
    'sabores':     ('IMG_4913.jpg', (4, 3), 0.50, 0.58, 1.0, (640, 1024)),
    'menus':       ('Gemini_Generated_Image_qpseeiqpseeiqpse.jpeg', (4, 3), 0.50, 0.50, 1.0, (640, 1024)),
    # bebidas.png tem cantos arredondados e sombra na própria imagem: usa-se só a parte opaca
    'bebidas':     ('bebidas.png', (4, 3), 0.50, 0.63, 1.0, (640, 1024)),
    'bebidas-retrato': ('bebidas.png', (4, 5), 0.50, 0.55, 1.0, (640, 1024)),
    'chimichurri': ('Gemini_Generated_Image_yo4ujryo4ujryo4u.jpeg', (4, 5), 0.50, 0.50, 1.0, (640, 1024)),
    'eventos':     ('IMG_4908.jpg', (4, 3), 0.50, 0.45, 1.0, (640, 1024, 1600)),
    # página dos sabores: foto fixa ao lado da lista e fotos largas entre os grupos
    'sabores-retrato': ('IMG_4913.jpg', (4, 5), 0.50, 0.50, 1.0, (640, 1024)),
    'tabuleiro':   ('IMG_4911.jpg', (16, 9), 0.40, 0.50, 1.35, (640, 1024, 1600)),
    'vapor':       ('IMG_4909.jpg', (16, 9), 0.50, 0.62, 1.0, (640, 1024, 1600)),
    'ingredientes': ('IMG_4916.jpg', (16, 9), 0.50, 0.50, 1.0, (640, 1024, 1600)),
    # foto de um sabor (opcional): 'sabor-T': ('ficheiro.jpg', (4, 3), 0.5, 0.5, 1.0, (320, 640)),
}

# Recortes com fundo transparente (feitos à mão, fora deste script): só se tiram as margens
# vazias e se converte para WebP com transparência, em vários tamanhos.
RECORTES = {
    'tabua': ('tabua_recorte.png', (640, 1024, 1600)),
    'crepe': ('crepe.png', (480, 800, 1200)),
    'sopa': ('sopa.png', (480, 800, 1200)),
}

# Imagem de partilha (WhatsApp, Facebook, etc.): JPG 1200x630 em public/og-image.jpg
OG = ('nova.JPG', 0.53, 0.56, 1.12)

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'img')


def crop(im, ratio, cx, cy, zoom):
    w, h = im.size
    rw, rh = ratio
    cw = min(w, h * rw / rh) / zoom
    ch = cw * rh / rw
    left = min(max(cx * w - cw / 2, 0), w - cw)
    top = min(max(cy * h - ch / 2, 0), h - ch)
    return im.crop((round(left), round(top), round(left + cw), round(top + ch)))


def main(src):
    os.makedirs(OUT, exist_ok=True)
    for name, (file, ratio, cx, cy, zoom, widths) in FOTOS.items():
        im = Image.open(os.path.join(src, file))
        icc = im.info.get('icc_profile')
        im = ImageOps.exif_transpose(im)
        if 'A' in im.getbands():
            # foto com transparência nas margens (cantos, sombra): fica só a parte totalmente opaca
            left, top, right, bottom = im.getchannel('A').point(lambda v: 255 if v >= 250 else 0).getbbox()
            im = im.crop((left + 8, top + 8, right - 8, bottom - 8))
        im = im.convert('RGB')
        im = crop(im, ratio, cx, cy, zoom)
        for width in widths:
            if width > im.width:
                continue
            height = round(width * ratio[1] / ratio[0])
            out = im.resize((width, height), Image.LANCZOS)
            path = os.path.join(OUT, f'{name}-{width}.webp')
            out.save(path, 'WEBP', quality=80, method=6, icc_profile=icc)
            print(f'{path}  {width}x{height}  {os.path.getsize(path) // 1024} KB')


def recortes(src):
    for name, (file, widths) in RECORTES.items():
        im = Image.open(os.path.join(src, file)).convert('RGBA')
        im = im.crop(im.getchannel('A').getbbox())
        for width in widths:
            height = round(width * im.height / im.width)
            out = im.resize((width, height), Image.LANCZOS)
            path = os.path.join(OUT, f'{name}-{width}.webp')
            out.save(path, 'WEBP', quality=82, alpha_quality=90, method=6)
            print(f'{path}  {width}x{height}  {os.path.getsize(path) // 1024} KB')


def og_image(src):
    file, cx, cy, zoom = OG
    im = Image.open(os.path.join(src, file))
    icc = im.info.get('icc_profile')
    im = crop(ImageOps.exif_transpose(im).convert('RGB'), (1200, 630), cx, cy, zoom).resize((1200, 630), Image.LANCZOS)
    path = os.path.join(OUT, '..', 'og-image.jpg')
    im.save(path, 'JPEG', quality=85, optimize=True, progressive=True, icc_profile=icc)
    print(f'{path}  1200x630  {os.path.getsize(path) // 1024} KB')


if __name__ == '__main__':
    main(sys.argv[1])
    recortes(sys.argv[1])
    og_image(sys.argv[1])
