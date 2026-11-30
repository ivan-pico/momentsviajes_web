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
favicon.svg, site.webmanifest, sitemap.xml, robots.txt, CNAME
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

## Pendiente de completar

- **Email de contacto**: constante `CONTACT_EMAIL` al inicio de `js/main.js` (valor provisional `hola@momentsviajes.com`, **pendiente de confirmar**). Es el único sitio donde está definido.
- **Datos del titular** (bloque único en `politica-privacidad.html`, marcados en amarillo): `[NOMBRE DEL TITULAR]`, `[NIF]`, `[DIRECCIÓN]`, `[EMAIL]`. Revisar también la política por si hay que ajustarla al tratamiento real de datos.
- Si se añaden cookies, analítica o contenido incrustado en el futuro, actualizar la política de cookies y añadir un banner de consentimiento.
