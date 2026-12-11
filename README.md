# Historical Chess

[English](#english) · [Español](#español)

## English

Every World Chess Championship, from Steinitz–Zukertort (1886) to Gukesh–Sindarov (2026), game by game. Each match has its score progression, the stories that made it famous, freely licensed photos, archival and recap videos, and every game replayable with a per-move Stockfish analysis.

### What makes it different

- **Checked by hand, not copied.** Every match was checked against Wikipedia, Mark Weeks and Edward Winter. Wrong results in the source PGNs were corrected and annotated (for example, game 7 of Karpov–Korchnoi 1981 was a draw, not a Korchnoi win).
- **Engine analysis precomputed.** About 1,100 games analyzed offline with Stockfish 17.1 at depth 18. Pages load a small JSON per game, with no engine running in the reader's browser.
- **Readable for everyone.** Tournament-poster design with light and dark modes, high contrast in both, text size from 87.5 % to 150 %, wider spacing, a color-blind friendly board and figurine or letter notation. All color pairs meet WCAG 2.2 (`npm run check:contrast`).
- **No ads, no sign-up, no cookies.** Anonymous, cookieless analytics with Umami, only on the public domain. YouTube players load only when the reader presses play.

### Stack

Astro 7 (static output) · Svelte 5 islands · TypeScript strict · cm-chessboard · chess.js and Stockfish (WASM) for the data pipeline. Bilingual routes `/es/` and `/en/` with `hreflang`.

### Project layout

```
src/content/matches/   one JSON per championship (schema in src/content.config.ts)
src/content/news/      one story per championship, grouped by champion
src/content/photos/    photo registry: caption, author, license, Commons source
src/components/        Astro components and Svelte islands (viewer/, match/, home/, ScoreRace…)
src/lib/               evaluation math, formatting, reading settings, view models
public/data/games/     precomputed engine analysis, one file per game
scripts/               data pipeline (PGN → match skeletons → analysis → validation)
data/pgn/              source PGNs (raw from pgnmentor.com, extra from Lichess studies)
```

### Commands

Requires Node 22.23.4 or newer (`.node-version` pins it).

```bash
npm install
npm run dev              # local site
npm run build            # astro check + static build into dist/
npm run data:skeleton    # create match JSON from the seed catalog and PGNs
npm run data:analyze     # Stockfish analysis, incremental (-- --workers 8 --depth 18)
npm run data:openings    # opening names per move, without running the engine again
npm run data:validate    # placeholders, score consistency, cross references
npm run check:contrast   # color pairs of the four reading modes against WCAG 2.2
```

### Deploy (Cloudflare Workers)

A Worker with static assets, no server code. Connect the GitHub repository in Cloudflare → Workers & Pages → Create → Import a repository, with:

- Build command: `npm run build` · Deploy command: `npx wrangler deploy` (it serves `dist`, as `wrangler.toml` says; the Worker's name there must match the dashboard's)
- Node: read from `.node-version`; no variables are needed (the Umami website id is in `src/data/site.ts`).
- Custom domain `historical-chess.riverogz.com`, the value of `site` in `astro.config.mjs`.
- In the domain's Security → Bots settings, leave AI crawlers allowed and turn off the managed robots.txt, so `public/robots.txt` is the one served.

`public/_headers` sets long caching for hashed files and the security headers; `src/pages/404.astro` is served for unknown paths. Search and AI metadata: canonical and `hreflang` links, Open Graph and Twitter cards with a 1200×630 image per page, schema.org data (`src/lib/seo.ts`), `sitemap-index.xml`, `robots.txt` and `llms.txt`.

### Credits

Games: pgnmentor.com and Lichess studies. Photos: Wikimedia Commons (Nationaal Archief / Anefo, Agence Rol and others), each with its license on the About page. Pieces: Cburnett, CC BY-SA 3.0, via cm-chessboard. Analysis: Stockfish. Opening names: Lichess chess-openings (CC0), in `data/openings/`.

### Rights and contact

© 2026 Jhon Rivero. All rights reserved: the code and the site's texts may not be reused without permission. Photos and chess pieces keep the license shown for each one. Questions or corrections: jhonrivero21@gmail.com.

## Español

Todos los campeonatos del mundo de ajedrez, de Steinitz–Zukertort (1886) a Gukesh–Sindarov (2026), partida por partida. Cada match tiene la evolución del marcador, las historias que lo hicieron famoso, fotos con licencia libre, videos de archivo y resúmenes, y todas las partidas para reproducir con el análisis de Stockfish jugada por jugada.

### Qué lo hace distinto

- **Revisado a mano, no copiado.** Cada match se revisó contra Wikipedia, Mark Weeks y Edward Winter. Los resultados equivocados de los PGN de origen se corrigieron y quedaron anotados (por ejemplo, la partida 7 de Karpov–Korchnoi 1981 fue tablas, no victoria de Korchnoi).
- **Análisis de motor precalculado.** Unas 1.100 partidas analizadas con Stockfish 17.1 a profundidad 18. Cada página carga un JSON pequeño por partida; el navegador del lector no corre ningún motor.
- **Legible para todos.** Diseño de cartel de torneo con modo claro y oscuro, alto contraste en los dos, tamaño de texto de 87,5 % a 150 %, espaciado amplio, tablero apto para daltonismo y notación con figuras o letras. Todos los pares de color cumplen WCAG 2.2 (`npm run check:contrast`).
- **Sin anuncios, registro ni cookies.** Medición anónima y sin cookies con Umami, solo en el dominio público. El reproductor de YouTube carga solo cuando el lector le da reproducir.

### Tecnología

Astro 7 (salida estática) · islas de Svelte 5 · TypeScript estricto · cm-chessboard · chess.js y Stockfish (WASM) para el procesamiento de datos. Rutas bilingües `/es/` y `/en/` con `hreflang`.

### Estructura

```
src/content/matches/   un JSON por campeonato (esquema en src/content.config.ts)
src/content/news/      una noticia por campeonato, agrupadas por campeón
src/content/photos/    registro de fotos: pie, autor, licencia, fuente en Commons
src/components/        componentes de Astro e islas de Svelte (viewer/, match/, home/, ScoreRace…)
src/lib/               cálculo de evaluación, formato, preferencias de lectura, modelos de vista
public/data/games/     análisis de motor precalculado, un archivo por partida
scripts/               procesamiento de datos (PGN → esqueletos → análisis → validación)
data/pgn/              PGN de origen (raw de pgnmentor.com, extra de estudios de Lichess)
```

### Comandos

Requiere Node 22.23.4 o superior (lo fija `.node-version`).

```bash
npm install
npm run dev              # sitio local
npm run build            # astro check + build estático en dist/
npm run data:skeleton    # crea los JSON de los matches desde el catálogo semilla y los PGN
npm run data:analyze     # análisis con Stockfish, incremental (-- --workers 8 --depth 18)
npm run data:openings    # nombres de apertura por jugada, sin volver a correr el motor
npm run data:validate    # marcadores pendientes, coherencia del marcador, referencias cruzadas
npm run check:contrast   # pares de color de los cuatro modos de lectura contra WCAG 2.2
```

### Despliegue (Cloudflare Workers)

Un Worker con archivos estáticos, sin código de servidor. Conecta el repositorio de GitHub en Cloudflare → Workers & Pages → Create → Import a repository, con:

- Comando de build: `npm run build` · Comando de despliegue: `npx wrangler deploy` (sirve `dist`, como dice `wrangler.toml`; el nombre del Worker ahí debe ser el mismo del panel)
- Node: lo toma de `.node-version`; no hace falta ninguna variable (el id del sitio en Umami está en `src/data/site.ts`).
- Dominio propio `historical-chess.riverogz.com`, el mismo valor de `site` en `astro.config.mjs`.
- En Security → Bots del dominio, deja permitidos los rastreadores de IA y apaga el robots.txt administrado, para que se sirva `public/robots.txt`.

`public/_headers` fija la caché larga de los archivos con huella y las cabeceras de seguridad; `src/pages/404.astro` se sirve para rutas inexistentes. Metadatos para buscadores e IA: enlaces canónicos y `hreflang`, tarjetas de Open Graph y Twitter con una imagen de 1200×630 por página, datos de schema.org (`src/lib/seo.ts`), `sitemap-index.xml`, `robots.txt` y `llms.txt`.

### Créditos

Partidas: pgnmentor.com y estudios de Lichess. Fotos: Wikimedia Commons (Nationaal Archief / Anefo, Agence Rol y otros), cada una con su licencia en la página «Sobre el sitio». Piezas: Cburnett, CC BY-SA 3.0, vía cm-chessboard. Análisis: Stockfish. Nombres de aperturas: Lichess chess-openings (CC0), en `data/openings/`.

### Derechos y contacto

© 2026 Jhon Rivero. Todos los derechos reservados: el código y los textos del sitio no se pueden reutilizar sin permiso. Las fotos y las piezas conservan la licencia indicada en cada una. Preguntas o correcciones: jhonrivero21@gmail.com.
