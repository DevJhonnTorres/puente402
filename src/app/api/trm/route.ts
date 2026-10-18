import { NextResponse } from "next/server";
import { withX402 } from "@x402/next";
import { NETWORK, PAY_TO, resourceServer } from "@/lib/x402";

// Servicio de ejemplo: TRM (tasa USD/COP) oficial desde datos.gov.co.
const TRM_URL = "https://www.datos.gov.co/resource/32sa-8pi3.json?$limit=1&$order=vigenciadesde%20DESC";

async function handler(): Promise<NextResponse> {
  try {
    const res = await fetch(TRM_URL, { cache: "no-store" });
    if (!res.ok) throw new Error(`datos.gov.co respondió ${res.status}`);
    const [row] = (await res.json()) as { valor: string; vigenciadesde: string; vigenciahasta: string }[];
    return NextResponse.json({
      par: "USD/COP",
      valor: Number(row.valor),
      vigenciaDesde: row.vigenciadesde,
      vigenciaHasta: row.vigenciahasta,
      fuente: "Superfinanciera vía datos.gov.co",
    });
  } catch (err) {
    // Status >= 400: withX402 no liquida el pago, el agente no paga por un error.
    return NextResponse.json({ error: "No se pudo obtener la TRM", detalle: String(err) }, { status: 502 });
  }
}

export const GET = withX402(
  handler,
  {
    accepts: [
      {
        scheme: "exact",
        price: process.env.TRM_PRICE ?? "$0.01",
        network: NETWORK,
        payTo: PAY_TO,
      },
    ],
    description: "TRM oficial USD/COP de Colombia (pago por consulta)",
  },
  resourceServer,
);
