import type { Metadata } from "next";
import Image from "next/image";
import { site, whatsapp } from "@/content/site";
import { mpConfigurado, obtenerPago } from "@/lib/mercadopago";

export const metadata: Metadata = { title: `Reserva – ${site.nombre}`, robots: { index: false } };

type Props = { searchParams: Promise<{ payment_id?: string }> };

// Mercado Pago vuelve acá después del pago con ?payment_id=...
// Verificamos el pago contra la API antes de mostrar el paso a WhatsApp.
export default async function Gracias({ searchParams }: Props) {
  const { payment_id } = await searchParams;

  let pago: Awaited<ReturnType<typeof obtenerPago>> | null = null;
  if (payment_id && /^\d+$/.test(payment_id) && mpConfigurado()) {
    pago = await obtenerPago(payment_id).catch((e) => (console.error(e), null));
  }

  const sesion = site.sesiones.items.find((s) => s.id === pago?.sesion);
  const nombreSesion = sesion?.titulo.toLowerCase() ?? "sesión";
  const aprobado = pago?.estado === "approved";
  const pendiente = pago?.estado === "pending" || pago?.estado === "in_process";

  return (
    <main className="section thanks">
      <div className="wrap narrow center">
        <a href="/" aria-label="Volver al inicio">
          <Image src="/logo.png" alt="" width={72} height={72} className="thanks-logo" />
        </a>

        {aprobado || pendiente ? (
          <>
            <p className="eyebrow">{aprobado ? "Pago confirmado" : "Pago en proceso"}</p>
            <h1 className="thanks-title">
              {aprobado ? "¡Gracias! Tu reserva está paga." : "Tu pago se está procesando."}
            </h1>
            <p className="body">
              {aprobado
                ? "Último paso: escribime por WhatsApp para coordinar el día y horario de tu sesión."
                : "Mercado Pago te avisará cuando se acredite. Mientras tanto, podés escribirme por WhatsApp para coordinar el turno."}
            </p>
            <a
              className="btn"
              href={whatsapp(
                `Hola Gabriela, acabo de ${aprobado ? "pagar" : "iniciar el pago de"} una ${nombreSesion} (pago Mercado Pago #${pago!.id}). Quisiera coordinar el turno.`
              )}
            >
              Coordinar mi turno por WhatsApp →
            </a>
            <p className="muted small">Número de pago: {pago!.id}</p>
          </>
        ) : (
          <>
            <p className="eyebrow">Reserva</p>
            <h1 className="thanks-title">No pudimos confirmar el pago</h1>
            <p className="body">
              Si ya pagaste, escribime por WhatsApp con el comprobante y lo revisamos. Si no, podés volver a intentarlo.
            </p>
            <div className="actions thanks-actions">
              <a className="btn" href="/#sesiones">Volver a intentar</a>
              <a className="link" href={whatsapp("Hola Gabriela, tuve un problema al pagar mi sesión.")}>
                Escribir por WhatsApp →
              </a>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
