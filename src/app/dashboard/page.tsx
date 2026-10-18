"use client";

import { useEffect, useState } from "react";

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

function Paso({ n, hecho, titulo, texto }: { n: number; hecho: boolean; titulo: string; texto: string }) {
  return (
    <li className="flex gap-3">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${
          hecho ? "bg-brand text-black" : "border border-line text-muted"
        }`}
      >
        {hecho ? "✓" : n}
      </span>
      <div>
        <p className={`text-sm font-medium ${hecho ? "text-foreground" : "text-muted"}`}>{titulo}</p>
        <p className="text-xs leading-5 text-muted">{texto}</p>
      </div>
    </li>
  );
}

function Metrica({ label, valor, ayuda }: { label: string; valor: string; ayuda: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold">{valor}</p>
      <p className="mt-2 text-xs leading-5 text-muted">{ayuda}</p>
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
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <div className="mb-8 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-accent">
        <strong>Vista previa.</strong> Tus endpoints se guardan en este navegador mientras conectamos la base de datos.
        Las URLs <code className="font-mono">/p/…</code> todavía no cobran; el servicio que sí cobra hoy es{" "}
        <a href="/api/trm" className="underline">/api/trm</a>.
      </div>

      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">Tu panel de Puente402</h1>
        <p className="max-w-2xl text-muted">
          Aquí conviertes tu API en un servicio que los agentes de IA pagan por uso. Sigue los pasos de la izquierda;
          cada campo te explica qué poner.
        </p>
      </header>

      {/* Métricas */}
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <Metrica label="Endpoints activos" valor={String(endpoints.length)} ayuda="Cada endpoint es una API tuya con precio. Los agentes pagan por llamada." />
        <Metrica label="Llamadas pagadas" valor="0" ayuda="Se cuentan solo las llamadas que el agente pagó y tu API respondió con éxito." />
        <Metrica label="Ingresos" valor="0.00 USDC" ayuda="1 USDC ≈ 1 dólar. Llega directo a tu wallet, sin que nosotros lo custodiemos." />
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Checklist */}
        <aside className="h-fit rounded-2xl border border-line bg-surface p-6">
          <p className="mb-5 text-sm font-semibold">Tu primera venta en 4 pasos</p>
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
            className="mt-6 block rounded-lg border border-line px-3 py-2 text-center text-xs text-muted hover:text-foreground"
          >
            Conseguir USDC de prueba (Base Sepolia) ↗
          </a>
        </aside>

        <div className="flex flex-col gap-8">
          {/* Formulario */}
          <form onSubmit={crear} className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 className="text-xl font-semibold">Registrar una API</h2>
            <p className="mt-1 text-sm text-muted">Tu API original no cambia. Puente402 se pone delante, cobra y luego reenvía la petición.</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium">Nombre del servicio</span>
                <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Clima Bogotá"
                  className="mt-2 w-full rounded-lg border border-line bg-background px-3 py-2 outline-none focus:border-brand" />
                <Ayuda>{nombre && errores.nombre ? <span className="text-red-400">{errores.nombre}</span> : "Así lo verán los agentes. También forma tu URL."}</Ayuda>
              </label>

              <label className="block">
                <span className="text-sm font-medium">Precio por llamada (USDC)</span>
                <div className="mt-2 flex items-center rounded-lg border border-line bg-background focus-within:border-brand">
                  <span className="pl-3 text-muted">$</span>
                  <input type="number" step="0.001" min="0" value={precio} onChange={(e) => setPrecio(e.target.value)}
                    className="w-full bg-transparent px-2 py-2 outline-none" />
                </div>
                <Ayuda>{errores.precio ? <span className="text-red-400">{errores.precio}</span> : `1.000 llamadas = $${(Number(precio || 0) * 1000).toFixed(2)} USDC. Recomendado: $0.001 – $0.05.`}</Ayuda>
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium">URL de tu API</span>
                <input value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="https://mi-api.co/clima?ciudad=bogota"
                  className="mt-2 w-full rounded-lg border border-line bg-background px-3 py-2 font-mono text-sm outline-none focus:border-brand" />
                <Ayuda>{errores.origen ? <span className="text-red-400">{errores.origen}</span> : "El endpoint que ya responde datos (JSON idealmente). Si responde con error, al agente no se le cobra."}</Ayuda>
              </label>

              <label className="block md:col-span-2">
                <span className="text-sm font-medium">Wallet de cobro</span>
                <input value={wallet} onChange={(e) => setWallet(e.target.value.trim())} placeholder="0x…"
                  className="mt-2 w-full rounded-lg border border-line bg-background px-3 py-2 font-mono text-sm outline-none focus:border-brand" />
                <Ayuda>{errores.wallet ? <span className="text-red-400">{errores.wallet}</span> : "Solo la dirección pública. Nunca pegues aquí tu llave privada ni tu frase semilla."}</Ayuda>
              </label>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6">
              <p className="text-xs text-muted">Red: <span className="text-foreground">Base Sepolia</span> (pruebas, sin dinero real)</p>
              <button disabled={!valido}
                className="rounded-full bg-brand px-6 py-2.5 font-medium text-black transition hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-40">
                Crear endpoint pagable
              </button>
            </div>
          </form>

          {/* Resultado */}
          {nuevo && (
            <section className="rounded-2xl border border-brand/40 bg-brand/5 p-6 md:p-8">
              <p className="text-sm font-medium text-brand">✓ Endpoint creado</p>
              <h2 className="mt-1 text-xl font-semibold">{nuevo.nombre}</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <code className="rounded-lg bg-black/60 px-3 py-2 font-mono text-sm text-emerald-200">{BASE}{nuevo.id}</code>
                <button onClick={() => navigator.clipboard.writeText(BASE + nuevo.id)}
                  className="rounded-full border border-line px-4 py-2 text-sm hover:bg-surface">Copiar URL</button>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted">
                <strong className="text-foreground">¿Qué pasa ahora?</strong> Cuando un agente llame a esta URL recibirá un{" "}
                <code className="font-mono">402</code> pidiendo ${nuevo.precio} USDC. Si paga, Puente402 llama a tu API y le
                entrega la respuesta; el dinero llega directo a tu wallet.
              </p>

              <div className="mt-6">
                <div className="flex gap-2 text-sm">
                  {(["agente", "curl"] as const).map((t) => (
                    <button key={t} onClick={() => setTab(t)}
                      className={`rounded-full px-4 py-1.5 ${tab === t ? "bg-foreground text-background" : "border border-line text-muted"}`}>
                      {t === "agente" ? "Así paga un agente (Node)" : "Probar con curl"}
                    </button>
                  ))}
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl border border-line bg-black/60 p-4 font-mono text-[13px] leading-6 text-emerald-200">
                  {tab === "agente" ? snippetAgente(nuevo) : snippetCurl(nuevo)}
                </pre>
              </div>
            </section>
          )}

          {/* Lista */}
          <section className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 className="text-xl font-semibold">Mis endpoints</h2>
            {endpoints.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Aún no tienes ninguno. Registra tu primera API arriba: en menos de un minuto tendrás una URL que los agentes pueden pagar.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-muted">
                    <tr className="border-b border-line">
                      <th className="py-2 font-normal">Servicio</th>
                      <th className="py-2 font-normal">Precio</th>
                      <th className="py-2 font-normal">URL pagable</th>
                      <th className="py-2 font-normal">Llamadas</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {endpoints.map((ep) => (
                      <tr key={ep.id} className="border-b border-line/60">
                        <td className="py-3 font-medium">{ep.nombre}</td>
                        <td className="py-3">${ep.precio}</td>
                        <td className="py-3 font-mono text-xs text-emerald-200">/p/{ep.id}</td>
                        <td className="py-3 text-muted">0</td>
                        <td className="py-3 text-right">
                          <button onClick={() => setNuevo(ep)} className="mr-3 text-xs text-brand hover:underline">Ver código</button>
                          <button onClick={() => { guardar(endpoints.filter((x) => x.id !== ep.id)); if (nuevo?.id === ep.id) setNuevo(null); }}
                            className="text-xs text-muted hover:text-red-400">Eliminar</button>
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
    </main>
  );
}
