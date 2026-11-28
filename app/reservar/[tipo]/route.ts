import { site, whatsapp } from "@/content/site";
import { crearPago, mpConfigurado } from "@/lib/mercadopago";

// /reservar/individual, /reservar/pareja -> checkout de Mercado Pago
export async function GET(req: Request, { params }: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await params;
  const sesion = site.sesiones.items.find((s) => s.id === tipo);
  if (!sesion) return new Response("Sesión no encontrada", { status: 404 });

  // Si Mercado Pago no está configurado o falla, el paciente no queda trabado: va directo a WhatsApp.
  const fallback = whatsapp(`Hola Gabriela, quisiera reservar una ${sesion.titulo.toLowerCase()}.`);
  if (!mpConfigurado()) {
    console.warn("MP_ACCESS_TOKEN no configurado: redirigiendo a WhatsApp sin pago");
    return Response.redirect(fallback, 303);
  }

  try {
    const url = await crearPago({
      id: sesion.id,
      titulo: `${sesion.titulo} – ${site.nombre}`,
      precio: sesion.precio,
      origin: new URL(req.url).origin,
    });
    return Response.redirect(url, 303);
  } catch (e) {
    console.error(e);
    return Response.redirect(fallback, 303);
  }
}
