# Moments Viajes - web

Web estática de **Moments Viajes**, travel planner que diseña viajes a medida (el cliente hace sus propias reservas). HTML + CSS + JS vanilla, sin frameworks ni paso de build, y **sin cookies**: sin analítica, sin contenido de terceros y con tipografías auto-alojadas.

## Estructura

```
index.html                 Inicio (hero, cómo funciona, reservas, guía, FAQ, contacto)
blog/index.html            Blog estilo feed de Instagram con tarjetas polaroid
blog/<slug>.html           7 entradas: kioto, islandia, toscana, marrakech, lofoten, lisboa, bali
politica-privacidad.html   Política de privacidad (RGPD/LOPDGDD) + datos del titular
politica-cookies.html      Política de cookies (la web no usa cookies)
404.html                   Página de error (usa rutas desde la raíz, ver nota)
css/styles.css             Único CSS
js/main.js                 Único JS (menú móvil, animaciones, formulario mailto)
fonts/                     Fraunces, Inter y Caveat en woff2 + licencias OFL
img/                       Imágenes del sitio (hero, planificacion, guia, acompanamiento, og-image.jpg, logo.svg)
img/blog/                  Fotos 4:5 de las entradas (01-kioto.webp ... 07-bali.webp)
favicon.svg/.ico/-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest, sitemap.xml, robots.txt, CNAME
scripts/set-domain.sh      Cambia el dominio en todo el sitio
```

Todos los enlaces y recursos internos son **rutas relativas**, así que el sitio funciona abriendo los ficheros en local, en cualquier dominio o en una subcarpeta. Excepción: `404.html` usa rutas desde la raíz (`/css/...`), porque el servidor la muestra en cualquier URL; requiere que el sitio esté en la raíz de un dominio.

## Previsualizar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Cambio de dominio

Las únicas URLs absolutas están en `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt` y `CNAME`. Para cambiar de dominio:

```bash
./scripts/set-domain.sh nuevodominio.com
```

El script lee el dominio actual de `CNAME`, lo sustituye en todos los ficheros y actualiza `CNAME`. Después, configura el dominio nuevo en GitHub Pages y en el DNS.

## Imágenes

Las imágenes las prepara aparte; deben existir con estas rutas exactas:

- `img/hero.webp`, `img/planificacion.webp`, `img/guia.webp`, `img/acompanamiento.webp` (3:2, 1920 px de ancho)
- `img/blog/01-kioto.webp` ... `img/blog/07-bali.webp` (4:5 vertical, 1600 px de ancho)
- `img/og-image.jpg` (1200x630)
- Variantes responsive generadas con `magick` (se mantienen los originales): blog `NN-slug-480/800/1200.webp`; sitio `nombre-800/1280.webp` (el original de 1920 px es la versión grande)
- `img/og/<slug>.jpg`: 1200x630 por entrada, recortadas desde las fotos del blog

## SEO

Lo que ya está hecho:

- Titles (50-60 car.) y meta descriptions únicos por página, con palabras clave de destino y de servicio (travel planner, viaje a medida, guía personalizada).
- `canonical` autorreferenciado, `robots` (`index,follow,max-image-preview:large`; `noindex` en la 404), `referrer`, `theme-color`, Open Graph (`article:*` en entradas) y Twitter Card con imagen propia por entrada.
- JSON-LD: `ProfessionalService` (logo, `sameAs`, `contactPoint`), `WebSite`, `FAQPage` (idéntico a las FAQ visibles), `Blog` con `blogPost`, `BlogPosting` por entrada y `BreadcrumbList`. Al editar las FAQ de `index.html`, actualiza también su JSON-LD.
- Rendimiento: `srcset`/`sizes`, `width`/`height` (sin CLS), `loading="lazy"` salvo hero y foto principal de cada entrada (con `preload` y `fetchpriority="high"`), fuentes con `preload` y `font-display:swap`, fuente de reserva con métricas ajustadas para Inter.
- `sitemap.xml` con `lastmod` e imágenes (actualizar `lastmod` al modificar una página) y `robots.txt` con `Sitemap`.
- Enlazado interno: migas de pan visibles, entradas relacionadas y enlaces a "cómo funciona" y contacto desde cada entrada.
- Iconos (ico, svg, png, apple-touch-icon) y `site.webmanifest` con iconos 192/512.

Manual (no se puede hacer desde el código):

- Dar de alta y verificar la propiedad en Google Search Console y Bing Webmaster Tools, y enviar `sitemap.xml`.
- Crear/optimizar el perfil de empresa de Google (Business Profile) si procede.
- Enlazar la web desde la bio de Instagram y desde otros sitios propios; conseguir menciones externas.
- Publicar contenido nuevo con regularidad (una entrada nueva debe añadirse al blog, a `sitemap.xml` y al JSON-LD de `blog/index.html`).
- Si se añade analítica o terceros, actualizar la política de cookies.

## Pendiente de completar

- **Email de contacto**: constante `CONTACT_EMAIL` al inicio de `js/main.js` (valor `momentsviajes@gmail.com`, ya configurado). Es el único sitio donde está definido.
- **Datos del titular** (`politica-privacidad.html`): ya rellenados. Revisar también la política por si hay que ajustarla al tratamiento real de datos.
- Si se añaden cookies, analítica o contenido incrustado en el futuro, actualizar la política de cookies y añadir un banner de consentimiento.
