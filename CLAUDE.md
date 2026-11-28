# EspacioPsii

Landing de la Lic. Gabriela Melman (psicóloga y sexóloga). Next.js (App Router) desplegado en Vercel. Todo el texto está en español rioplatense (voseo).

## Dónde se edita qué

- **Contenido (precios, textos, preguntas frecuentes, testimonios, links de reserva, redes):** solo `content/site.ts`. Para cambios de contenido no hace falta tocar otro archivo.
  - Precio: `sesiones.items[].precio` (número, sin puntos; se formatea como `$60.000`). `null` = no mostrar precio.
  - Botones de reservar: abren WhatsApp (`WHATSAPP` arriba de todo) con el mensaje de cada sesión (`link: whatsapp("...")`).
  - `**texto**` dentro de `sobreMi.parrafos` se muestra en negrita.
- **Estructura de la página:** `app/page.tsx`.
- **Estilos:** `app/globals.css` (colores de marca en `:root`: crema, bordó `#580c21`, cobre `#b66a3c`).
- **Imágenes y video:** `public/`.

## Comandos

- `npm run dev` → http://localhost:3000
- `npm run build` → verificar antes de publicar.

Cada push a `main` despliega automáticamente en Vercel.

## Referencias

- `old-site/`: export HTML del sitio viejo en WordPress (solo referencia, no se despliega).
- `assets-references/`: logos, banners y fotos originales.
