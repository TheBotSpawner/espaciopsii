# EspacioPsii

Landing de la Lic. Gabriela Melman (psicóloga y sexóloga). Next.js (App Router) desplegado en Vercel. Todo el texto está en español rioplatense (voseo).

## Dónde se edita qué

- **Contenido (precios, textos, preguntas frecuentes, testimonios, links de reserva, redes):** solo `content/site.ts`. Para cambios de contenido no hace falta tocar otro archivo.
  - Precio: `sesiones.items[].precio` (número, sin puntos; se formatea como `$60.000`). Es también el monto que se cobra en Mercado Pago.
  - Número de WhatsApp: constante `WHATSAPP` arriba de todo.

## Flujo de reserva y pago

1. Botón "Reservar" → `/reservar/<id>` ([app/reservar/[tipo]/route.ts](app/reservar/[tipo]/route.ts)) crea un pago en Mercado Pago Checkout Pro y redirige al checkout.
2. Pago aprobado → Mercado Pago vuelve a `/gracias?payment_id=...` ([app/gracias/page.tsx](app/gracias/page.tsx)), que **verifica el pago contra la API** y recién ahí muestra el botón a WhatsApp con el número de pago.
3. Llamadas a la API en [lib/mercadopago.ts](lib/mercadopago.ts). Requiere `MP_ACCESS_TOKEN` (ver `.env.example`); sin token o si Mercado Pago falla, el botón va directo a WhatsApp para no trabar al paciente.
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
