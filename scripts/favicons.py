"""Gera os ícones do site (Google, separadores do browser, ecrã do telemóvel) a partir do logótipo.

Uso:  python3 -I scripts/favicons.py

O Google mostra o favicon ao lado do resultado de pesquisa: tem de ser quadrado e com
um tamanho múltiplo de 48 px. O logótipo é largo, por isso é centrado num quadrado creme.
"""
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'public')
CREME = (243, 235, 200, 255)  # #F3EBC8, a cor creme da marca


def square_icon(size, fill=0.9):
    logo = Image.open(os.path.join(ROOT, 'logo.png')).convert('RGBA')
    logo = logo.crop(logo.getchannel('A').getbbox())
    width = round(size * fill)
    height = round(logo.height * width / logo.width)
    logo = logo.resize((width, height), Image.LANCZOS)
    icon = Image.new('RGBA', (size, size), CREME)
    icon.alpha_composite(logo, ((size - width) // 2, (size - height) // 2))
    return icon


if __name__ == '__main__':
    for size, name in [(48, 'favicon.png'), (96, 'favicon-96.png'), (192, 'favicon-192.png'), (180, 'apple-touch-icon.png')]:
        square_icon(size).convert('RGB').save(os.path.join(ROOT, name), optimize=True)
        print(name, size)
    square_icon(48).save(os.path.join(ROOT, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
    print('favicon.ico 16/32/48')

    # Logótipo do topo do site: sem fundo e sem margens vazias
    logo = Image.open(os.path.join(ROOT, 'logo.png')).convert('RGBA')
    logo = logo.crop(logo.getchannel('A').getbbox())
    logo.save(os.path.join(ROOT, 'logo-topo.webp'), 'WEBP', quality=90, alpha_quality=100, method=6)
    print('logo-topo.webp', logo.size)
