# Al'Horno Empanadas — site

Site do Al'Horno (www.alhorno.pt). React + Vite + Tailwind, publicado na Vercel.
Cada página e cada idioma é gerado em HTML estático, para o texto e os dados estruturados
serem lidos por motores de pesquisa e assistentes de IA sem executar JavaScript.

## Correr localmente
```
npm install
npm run dev     # http://localhost:3000 (modo de desenvolvimento)
npm run build   # gera dist/: 12 páginas HTML (pt, en, es), sitemap.xml e llms.txt
```

## Páginas
| Página | PT | EN | ES |
|---|---|---|---|
| Início | `/` | `/en` | `/es` |
| Empanadas | `/empanadas` | `/en/empanadas` | `/es/empanadas` |
| Menus | `/menus` | `/en/menus` | `/es/menus` |
| Bebidas | `/bebidas` | `/en/drinks` | `/es/bebidas` |

Os endereços antigos (`/#empanadas`, `?lang=en`) redirecionam para os novos.

## Onde mudar conteúdos
- `src/data.ts` → `CONTACT` (nome, morada, horário, contactos — iguais ao Google Business Profile),
  empanadas, bebidas, menus, alergénios, perguntas frequentes e textos (PT/EN/ES).
  O JSON-LD, o `sitemap.xml` e o `llms.txt` são gerados a partir destes dados.
- `src/seo.ts` → títulos e descrições de cada página, JSON-LD, sitemap e llms.txt.
- `public/robots.txt` → acesso dos robôs de pesquisa e de IA.

## Fotos
As fotos originais não estão no repositório. Para as gerar outra vez (WebP em vários tamanhos
e a imagem de partilha `og-image.jpg`):
```
npm run fotos -- "<pasta com as fotos originais>"
```
Para dar foto a um sabor: acrescentar `'sabor-<código>'` em `scripts/fotos.py` e
`photo: 'sabor-<código>'` nesse sabor em `src/data.ts`.

## Firebase
O site já não usa o Firebase. `firestore.rules` bloqueia todo o acesso — publicar na consola do Firebase.
