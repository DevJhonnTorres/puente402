"use client";

import { useEffect, useState } from "react";
import { CheckIcon, LinkExternalIcon } from "@primer/octicons-react";
import { Badge, Eyebrow } from "@/components/ui";

type Endpoint = {
  id: string;
  nombre: string;
  origen: string;
  precio: string;
  wallet: string;
  creado: string;
};

const STORAGE_KEY = "puente402:endpoints";
const BASE = "https://puente402.vercel.app/p/";

function slug(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "mi-api"
  );
}

const esWallet = (w: string) => /^0x[a-fA-F0-9]{40}$/.test(w);
const esUrl = (u: string) => /^https?:\/\/.+\..+/.test(u);

function Ayuda({ children }: { children: React.ReactNode }) {
  return <p className="mt-1.5 text-xs leading-5 text-muted">{children}</p>;
}

const err = "text-red-700";
const input =
  "mt-2 w-full rounded-none border border-line bg-white px-3 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-dim focus:border-ink";
const label = "font-mono text-[12px] uppercase tracking-[0.2em] text-label";

function Paso({ n, hecho, titulo, texto }: { n: number; hecho: boolean; titulo: string; texto: string }) {
  return (
    <li className="flex gap-3">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center border font-mono text-xs ${
          hecho ? "border-ink bg-ink text-white" : "border-line text-muted"
        }`}
      >
        {hecho ? <CheckIcon size={14} /> : n}
      </span>
      <div>
        <p className={`text-sm font-medium ${hecho ? "text-ink" : "text-muted"}`}>{titulo}</p>
        <p className="text-xs leading-5 text-muted">{texto}</p>
      </div>
    </li>
  );
}

function Metrica({ label: etiqueta, valor, ayuda }: { label: string; valor: string; ayuda: string }) {
  return (
    <div className="card-lift border border-line bg-white p-6">
      <p className={label}>{etiqueta}</p>
      <p className="mt-3 font-display text-[36px] font-medium leading-none tracking-[-0.04em] text-ink">{valor}</p>
      <p className="mt-4 text-xs leading-5 text-muted">{ayuda}</p>
    </div>
  );
}

export default function Dashboard() {
  const [endpoints, setEndpoints] = useState<Endpoint[]>([]);
  const [nombre, setNombre] = useState("");
  const [origen, setOrigen] = useState("");
  const [precio, setPrecio] = useState("0.01");
  const [wallet, setWallet] = useState("");
  const [nuevo, setNuevo] = useState<Endpoint | null>(null);
  const [tab, setTab] = useState<"curl" | "agente">("agente");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial desde localStorage
    if (raw) setEndpoints(JSON.parse(raw));
  }, []);

  const guardar = (lista: Endpoint[]) => {
    setEndpoints(lista);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  };

  const errores = {
    nombre: nombre.trim().length < 3 ? "Escribe al menos 3 letras." : "",
    origen: origen && !esUrl(origen) ? "Debe empezar por https:// y ser una URL válida." : "",
    precio: Number(precio) > 0 ? "" : "El precio debe ser mayor que 0.",
    wallet: wallet && !esWallet(wallet) ? "Una dirección EVM tiene 0x + 40 caracteres." : "",
  };
  const valido = !errores.nombre && esUrl(origen) && !errores.precio && esWallet(wallet);

  const crear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valido) return;
    let id = slug(nombre);
    if (endpoints.some((x) => x.id === id)) id = `${id}-${endpoints.length + 1}`;
    const ep: Endpoint = { id, nombre: nombre.trim(), origen, precio, wallet, creado: new Date().toISOString() };
    guardar([ep, ...endpoints]);
    setNuevo(ep);
    setNombre("");
    setOrigen("");
  };

  const progreso = {
    wallet: esWallet(wallet) || endpoints.length > 0,
    api: endpoints.length > 0,
    endpoint: endpoints.length > 0,
  };

  const snippetAgente = (ep: Endpoint) => `import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

const cuenta = privateKeyToAccount(process.env.AGENT_PRIVATE_KEY);
const pagar = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:*", client: new ExactEvmScheme(cuenta) }],
});

// Paga $${ep.precio} en USDC automáticamente y recibe la respuesta
const res = await pagar("${BASE}${ep.id}");
console.log(await res.json());`;

  const snippetCurl = (ep: Endpoint) => `curl -i ${BASE}${ep.id}

# Sin pago verás:
HTTP/1.1 402 Payment Required
# El header payment-required trae: precio ${ep.precio} USDC,
# red Base Sepolia y tu wallet ${ep.wallet.slice(0, 6)}…${ep.wallet.slice(-4)}`;

  return (
    <main className="flex-1">
      {/* Encabezado */}
      <section className="relative overflow-hidden border-b border-line pb-14 pt-16 md:pb-20 md:pt-24">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1200px] px-5 md:px-12">
          <Eyebrow number="01">Dashboard</Eyebrow>
          <h1 className="mb-6 font-display text-[clamp(40px,6.5vw,88px)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
            Tu panel de <em>Puente402.</em>
          </h1>
          <p className="max-w-[680px] text-[18px] leading-[1.7] text-muted md:text-[20px]">
            Aquí conviertes tu API en un servicio que los agentes de IA pagan por uso. Sigue los pasos de la izquierda;
            cada campo te explica qué poner.
          </p>
          <div className="mt-8 flex max-w-[760px] flex-col gap-2 border border-line bg-white px-4 py-3 text-sm text-muted">
            <Badge>Vista previa</Badge>
            <p>
              <strong className="text-ink">Vista previa.</strong> Tus endpoints se guardan en este navegador mientras conectamos la base de datos.
              Las URLs <code className="font-mono text-ink">/p/…</code> todavía no cobran; el servicio que sí cobra hoy es{" "}
              <a href="/api/trm" className="text-blue underline hover:text-ink">/api/trm</a>.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 md:px-12 md:py-20">
        {/* Métricas */}
        <section className="grid gap-4 md:grid-cols-3">
          <Metrica label="Endpoints activos" valor={String(endpoints.length)} ayuda="Cada endpoint es una API tuya con precio. Los agentes pagan por llamada." />
          <Metrica label="Llamadas pagadas" valor="0" ayuda="Se cuentan solo las llamadas que el agente pagó y tu API respondió con éxito." />
          <Metrica label="Ingresos" valor="0.00 USDC" ayuda="1 USDC ≈ 1 dólar. Llega directo a tu wallet, sin que nosotros lo custodiemos." />
        </section>

        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Checklist */}
          <aside className="h-fit border border-line bg-surface p-6">
            <p className={`mb-5 ${label}`}>Tu primera venta en 4 pasos</p>
            <ol className="flex flex-col gap-5">
              <Paso n={1} hecho={progreso.wallet} titulo="Ten una wallet de cobro" texto="Una dirección 0x… de MetaMask, Coinbase Wallet u otra EVM." />
              <Paso n={2} hecho={progreso.api} titulo="Registra tu API" texto="La URL que ya tienes funcionando y el precio por llamada." />
              <Paso n={3} hecho={progreso.endpoint} titulo="Copia tu endpoint pagable" texto="Compártelo con agentes o publícalo en tu documentación." />
              <Paso n={4} hecho={false} titulo="Recibe el primer pago" texto="Prueba con el código de ejemplo y USDC del faucet de Circle." />
            </ol>
            <a
              href="https://faucet.circle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 border border-line bg-white px-3 py-2.5 text-center text-xs text-muted no-underline transition-colors hover:border-ink hover:text-ink"
            >
              Conseguir USDC de prueba (Base Sepolia) <LinkExternalIcon size={12} />
            </a>
          </aside>

          <div className="flex flex-col gap-8">
            {/* Formulario */}
            <form onSubmit={crear} className="border border-line bg-white p-6 md:p-8">
              <h2 className="font-display text-[26px] font-medium tracking-[-0.03em]">Registrar una <em>API</em></h2>
              <p className="mt-2 text-sm text-muted">Tu API original no cambia. Puente402 se pone delante, cobra y luego reenvía la petición.</p>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className={label}>Nombre del servicio</span>
                  <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Clima Bogotá" className={input} />
                  <Ayuda>{nombre && errores.nombre ? <span className={err}>{errores.nombre}</span> : "Así lo verán los agentes. También forma tu URL."}</Ayuda>
                </label>

                <label className="block">
                  <span className={label}>Precio por llamada (USDC)</span>
                  <div className="mt-2 flex items-center border border-line bg-white transition-colors focus-within:border-ink">
                    <span className="pl-3 text-muted">$</span>
                    <input type="number" step="0.001" min="0" value={precio} onChange={(e) => setPrecio(e.target.value)}
                      className="w-full bg-transparent px-2 py-2.5 text-[15px] outline-none" />
                  </div>
                  <Ayuda>{errores.precio ? <span className={err}>{errores.precio}</span> : `1.000 llamadas = $${(Number(precio || 0) * 1000).toFixed(2)} USDC. Recomendado: $0.001 – $0.05.`}</Ayuda>
                </label>

                <label className="block md:col-span-2">
                  <span className={label}>URL de tu API</span>
                  <input value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="https://mi-api.co/clima?ciudad=bogota"
                    className={`${input} font-mono text-sm`} />
                  <Ayuda>{errores.origen ? <span className={err}>{errores.origen}</span> : "El endpoint que ya responde datos (JSON idealmente). Si responde con error, al agente no se le cobra."}</Ayuda>
                </label>

                <label className="block md:col-span-2">
                  <span className={label}>Wallet de cobro</span>
                  <input value={wallet} onChange={(e) => setWallet(e.target.value.trim())} placeholder="0x…"
                    className={`${input} font-mono text-sm`} />
                  <Ayuda>{errores.wallet ? <span className={err}>{errores.wallet}</span> : "Solo la dirección pública. Nunca pegues aquí tu llave privada ni tu frase semilla."}</Ayuda>
                </label>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <p className="text-xs text-muted">Red: <span className="font-mono text-ink">Base Sepolia</span> (pruebas, sin dinero real)</p>
                <button disabled={!valido}
                  className="rounded-none border border-ink bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:border-[#262626] hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-40">
                  Crear endpoint pagable
                </button>
              </div>
            </form>

            {/* Resultado */}
            {nuevo && (
              <section className="border border-ink bg-surface p-6 md:p-8">
                <p className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.2em] text-ok">
                  <CheckIcon size={14} /> Endpoint creado
                </p>
                <h2 className="mt-2 font-display text-[26px] font-medium tracking-[-0.03em]">{nuevo.nombre}</h2>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <code className="border border-line bg-white px-3 py-2 font-mono text-sm text-ink">{BASE}{nuevo.id}</code>
                  <button onClick={() => navigator.clipboard.writeText(BASE + nuevo.id)}
                    className="rounded-none border border-line bg-white px-4 py-2 text-sm transition-colors hover:border-ink">Copiar URL</button>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">
                  <strong className="text-ink">¿Qué pasa ahora?</strong> Cuando un agente llame a esta URL recibirá un{" "}
                  <code className="font-mono text-ink">402</code> pidiendo ${nuevo.precio} USDC. Si paga, Puente402 llama a tu API y le
                  entrega la respuesta; el dinero llega directo a tu wallet.
                </p>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2 text-sm">
                    {(["agente", "curl"] as const).map((t) => (
                      <button key={t} onClick={() => setTab(t)}
                        className={`rounded-none border px-4 py-1.5 transition-colors ${tab === t ? "border-ink bg-ink text-white" : "border-line bg-white text-muted hover:border-ink hover:text-ink"}`}>
                        {t === "agente" ? "Así paga un agente (Node)" : "Probar con curl"}
                      </button>
                    ))}
                  </div>
                  <pre className="mt-3 overflow-x-auto border border-line bg-white p-4 font-mono text-[13px] leading-6 text-ink">
                    {tab === "agente" ? snippetAgente(nuevo) : snippetCurl(nuevo)}
                  </pre>
                </div>
              </section>
            )}

            {/* Lista */}
            <section className="border border-line bg-white p-6 md:p-8">
              <h2 className="font-display text-[26px] font-medium tracking-[-0.03em]">Mis <em>endpoints</em></h2>
              {endpoints.length === 0 ? (
                <p className="mt-3 text-sm text-muted">
                  Aún no tienes ninguno. Registra tu primera API arriba: en menos de un minuto tendrás una URL que los agentes pueden pagar.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="text-label">
                      <tr className="border-b border-ink font-mono text-[12px] uppercase tracking-[0.2em]">
                        <th className="py-2 font-normal">Servicio</th>
                        <th className="py-2 font-normal">Precio</th>
                        <th className="py-2 font-normal">URL pagable</th>
                        <th className="py-2 font-normal">Llamadas</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {endpoints.map((ep) => (
                        <tr key={ep.id} className="border-b border-line">
                          <td className="py-3 font-medium">{ep.nombre}</td>
                          <td className="py-3">${ep.precio}</td>
                          <td className="py-3 font-mono text-xs text-blue">/p/{ep.id}</td>
                          <td className="py-3 text-muted">0</td>
                          <td className="py-3 text-right">
                            <button onClick={() => setNuevo(ep)} className="mr-3 text-xs text-ink underline-offset-4 hover:underline">Ver código</button>
                            <button onClick={() => { guardar(endpoints.filter((x) => x.id !== ep.id)); if (nuevo?.id === ep.id) setNuevo(null); }}
                              className="text-xs text-muted hover:text-red-700">Eliminar</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
