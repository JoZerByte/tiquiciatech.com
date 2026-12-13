# tiquiciatech.com

Sitio web de Tiquicia Tech S.A. Es un sitio estático (HTML, CSS y JavaScript, sin paso de compilación) publicado con GitHub Pages.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `index.html` | Todo el contenido de la página: textos, servicios, proyectos y formulario |
| `styles.css` | Colores, tipografías y diseño. Los colores están al inicio, en `:root` |
| `script.js` | Envío del formulario de contacto |
| `en/index.html` | Versión en inglés. Cada cambio de texto en `index.html` debe repetirse aquí |
| `geekyfeeder/index.html`, `en/geekyfeeder/index.html` | Caso completo de GeekyFeeder. La portada solo lleva el resumen. geekyfeeder.com reenvía a esta página |
| `drelectrico/index.html`, `en/drelectrico/index.html` | Caso completo de Dr.Eléctrico. La portada solo lleva el resumen |
| `trulysense/index.html`, `en/trulysense/index.html` | Página de TrulySense Technology en español e inglés. trulysense.com reenvía a esta página |
| `sitemap.xml`, `robots.txt` | Indican a los buscadores qué páginas existen |
| `og.png`, `logo.png` | Imagen al compartir el enlace y logo para buscadores |
| `gracias.html` | Página que se muestra tras enviar el formulario sin JavaScript |
| `CNAME` | Dominio personalizado para GitHub Pages (`tiquiciatech.com`) |

## Ver el sitio en su computadora

```bash
python3 -m http.server 8000
```

Luego abra http://localhost:8000.

## Publicar cambios

Lo que está en la rama `main` es lo que está publicado. Para tener control de cada publicación:

1. Cree una rama para el cambio: `git checkout -b mi-cambio`
2. Edite, revise en su computadora y haga commit.
3. Suba la rama y abra un pull request: `git push -u origin mi-cambio` y `gh pr create`
4. Cuando esté conforme, haga merge a `main`. GitHub Pages publica en uno o dos minutos.

Para deshacer una publicación: `git revert <commit>` en `main` y `git push`.

## Formulario de contacto

El formulario envía los mensajes a info@tiquiciatech.com por medio de [FormSubmit](https://formsubmit.co), un servicio gratuito que no requiere cuenta.

**Activación (una sola vez):** el primer mensaje enviado desde el sitio publicado no llega como mensaje; FormSubmit envía a info@tiquiciatech.com un correo con un enlace de activación. Después de abrir ese enlace, todos los mensajes llegan normalmente.

Para cambiar el correo de destino, cámbielo en `index.html` (atributo `action` del formulario) y en `script.js` (constante `ENDPOINT`).

## Agregar un proyecto nuevo

En `index.html`, sección `id="trabajo"`, copie un bloque `<article class="case">…</article>` (el de Dr.Eléctrico es el más simple) y cambie los textos. Repita el cambio en `en/index.html`.

## SEO

Cada página tiene título, descripción, URL canónica, etiquetas `hreflang` (español e inglés), Open Graph y datos estructurados de schema.org (bloque `application/ld+json` en el `<head>`).

Al cambiar contenido:

- Si agrega o quita un servicio, actualice también `hasOfferCatalog` en el bloque `ld+json` de ambas versiones.
- Si agrega una página nueva, agréguela a `sitemap.xml` y actualice la fecha `lastmod`.
- Mantenga un solo `<h1>` por página y la descripción en unos 155 caracteres.

Pendiente fuera del código (una sola vez, después de publicar):

1. Registrar el dominio en [Google Search Console](https://search.google.com/search-console) y enviar `https://tiquiciatech.com/sitemap.xml`.
2. Hacer lo mismo en [Bing Webmaster Tools](https://www.bing.com/webmasters).
3. Crear el Perfil de Empresa en Google (Google Business Profile) para búsquedas locales en Costa Rica.
4. Conseguir enlaces desde los sitios de GeekyFeeder y Dr.Eléctrico hacia tiquiciatech.com.
