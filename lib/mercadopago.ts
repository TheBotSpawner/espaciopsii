// Mercado Pago Checkout Pro vía API REST (sin SDK).
// Requiere la variable de entorno MP_ACCESS_TOKEN (credencial de producción de la cuenta de Gabriela).
const API = "https://api.mercadopago.com";
const token = () => process.env.MP_ACCESS_TOKEN;

export const mpConfigurado = () => Boolean(token());

const mp = async (path: string, init?: RequestInit) => {
  const res = await fetch(API + path, {
    ...init,
    headers: { Authorization: `Bearer ${token()}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Mercado Pago ${path}: ${res.status} ${await res.text()}`);
  return res.json();
};

// Crea la preferencia de pago y devuelve la URL del checkout.
export async function crearPago(opts: { id: string; titulo: string; precio: number; origin: string }) {
  const { id, titulo, precio, origin } = opts;
  const pref = await mp("/checkout/preferences", {
    method: "POST",
    body: JSON.stringify({
      items: [{ id, title: titulo, quantity: 1, currency_id: "ARS", unit_price: precio }],
      external_reference: id,
      statement_descriptor: "ESPACIOPSII",
      back_urls: {
        success: `${origin}/gracias`,
        pending: `${origin}/gracias`,
        failure: `${origin}/#sesiones`,
      },
      // Mercado Pago solo acepta volver automáticamente a URLs https (no a localhost).
      ...(origin.startsWith("https://") && { auto_return: "approved" }),
    }),
  });
  return pref.init_point as string;
}

// Consulta un pago real en Mercado Pago (no confiamos en los parámetros de la URL).
export async function obtenerPago(paymentId: string) {
  const p = await mp(`/v1/payments/${encodeURIComponent(paymentId)}`);
  return { id: String(p.id), estado: p.status as string, sesion: p.external_reference as string };
}
