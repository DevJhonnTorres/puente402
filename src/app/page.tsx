import Link from "next/link";

const TX_DEMO = "0xb2a4dcfb7097cbe0800c44549814d92803e737f5c341ade2eb19869807b1067b";

const flujo = [
  { n: "1", titulo: "El agente pide", texto: "Un agente de IA llama a tu endpoint como a cualquier API.", tag: "GET /api/trm" },
  { n: "2", titulo: "Puente402 cobra", texto: "Responde 402 Payment Required con el precio, la red y tu wallet.", tag: "HTTP 402" },
  { n: "3", titulo: "El agente firma", texto: "Firma una autorización en USDC. No necesita ETH ni tarjeta.", tag: "USDC · firma" },
  { n: "4", titulo: "Se liquida on-chain", texto: "El facilitador ejecuta el pago en Base y el agente recibe tus datos.", tag: "HTTP 200" },
];

const pasos = [
  {
    titulo: "Crea tu wallet de cobro",
    texto:
      "Es la dirección donde vas a recibir los USDC. Puede ser MetaMask, Coinbase Wallet o cualquier wallet EVM. Solo necesitamos la dirección pública (empieza por 0x), nunca tu llave privada.",
    tip: "Consejo: para pruebas usa una wallet nueva, separada de tus fondos personales.",
    code: "0x5BAE99b32f55531Ef9EFb919498b5371205daDE7",
  },
  {
    titulo: "Registra tu API y ponle precio",
    texto:
      "En el dashboard pegas la URL de tu API (por ejemplo, un endpoint que devuelve datos del clima, precios o un análisis con IA) y decides cuánto cobrar por cada llamada. Puede ser desde $0.001.",
    tip: "Consejo: empieza con precios bajos. Los agentes hacen muchas llamadas pequeñas.",
    code: "URL origen:  https://mi-api.co/clima\nPrecio:      $0.01 por llamada\nRed:         Base Sepolia (testnet)",
  },
  {
    titulo: "Recibe tu endpoint pagable",
    texto:
      "Puente402 te da una URL nueva. Quien la llame sin pagar recibe un 402 con las instrucciones de cobro; quien pague recibe la respuesta de tu API. Tu API original no cambia nada.",
    tip: "Si tu API responde con error, no se cobra: el pago solo se liquida con respuestas exitosas.",
    code: "https://puente402.vercel.app/p/clima-bogota",
  },
  {
    titulo: "Un agente la consume y paga",
    texto:
      "Cualquier agente con el SDK de x402 paga solo. Así se ve del lado del agente: tres líneas y el pago ocurre automáticamente cuando recibe el 402.",
    tip: "Funciona con agentes en Node, Python, y pronto vía MCP para Claude.",
    code: `import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";

const pagar = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:*", client: new ExactEvmScheme(cuenta) }],
});
const res = await pagar("https://puente402.vercel.app/p/clima-bogota");`,
  },
  {
    titulo: "Mira tus ingresos y retira",
    texto:
      "En el dashboard ves cada llamada pagada, cuánto llevas ganado y el hash de cada transacción para verificarla en BaseScan. Próximamente: retiro directo a pesos colombianos en tu banco o Nequi.",
    tip: "Puedes ahorrar en USDC (dólares digitales) o convertir a moneda local cuando quieras.",
    code: "Hoy:  12 llamadas · 0.12 USDC\nTx:   0x54c7…e40e  ✓ liquidada",
  },
];

const faqs = [
  {
    q: "¿Qué es x402?",
    a: "Un protocolo abierto (impulsado por Coinbase, con Cloudflare, Google y Stripe en el ecosistema) que usa el código HTTP 402 'Payment Required' para que una API pida un pago antes de responder. Hace que pagar sea tan simple como hacer un fetch.",
  },
  {
    q: "¿Qué es USDC y por qué no pesos o tarjeta?",
    a: "USDC es un dólar digital (1 USDC ≈ 1 USD) emitido por Circle. Los agentes de IA no pueden abrir cuentas bancarias ni usar tarjetas, pero sí pueden firmar pagos con una wallet en segundos y por centavos.",
  },
  {
    q: "¿El agente necesita ETH para el gas?",
    a: "No. El agente solo firma una autorización; el facilitador x402 envía la transacción y paga el gas. El agente solo necesita USDC.",
  },
  {
    q: "¿Esto es dinero real?",
    a: "Todavía no. Hoy Puente402 funciona en Base Sepolia, una red de pruebas: los USDC son gratis desde el faucet de Circle. Pasaremos a mainnet cuando terminemos auditoría y alianzas de retiro.",
  },
  {
    q: "¿Ustedes guardan mi dinero?",
    a: "No. Los pagos van directo de la wallet del agente a tu wallet, on-chain. Puente402 nunca custodia tus fondos ni ve tus llaves privadas.",
  },
  {
    q: "¿Cómo convierto a pesos colombianos?",
    a: "Está en el roadmap (Fase 2): un socio con licencia hará la conversión USDC → COP y el depósito a tu cuenta o Nequi, con KYC. Mientras tanto puedes usar cualquier exchange que opere en Colombia.",
  },
];

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl border border-line bg-black/60 p-4 font-mono text-[13px] leading-6 text-emerald-200">
      {children}
    </pre>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-20 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-sm text-brand">
              Testnet en vivo · Base Sepolia
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Tu API cobra sola a los <span className="text-brand">agentes de IA</span>.
              <br />
              En dólares digitales. <span className="text-accent">Desde LATAM.</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted">
              Puente402 convierte cualquier API en un servicio de pago por uso para agentes de IA. Sin cuentas, sin
              tarjetas, sin contratos: el agente paga centavos en USDC y recibe tu respuesta en segundos.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/dashboard" className="rounded-full bg-brand px-6 py-3 font-medium text-black hover:bg-brand-strong">
                Empezar ahora — es gratis
              </Link>
              <a href="#paso-a-paso" className="rounded-full border border-line px-6 py-3 font-medium hover:bg-surface">
                Ver el paso a paso
              </a>
            </div>
          </div>

          {/* Terminal */}
          <div className="rounded-2xl border border-line bg-surface shadow-2xl shadow-emerald-500/5">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-2 font-mono text-xs text-muted">agente-paga.mts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
              <span className="text-muted">$ npm run agente</span>
              {"\n"}Sin pago <span className="text-muted">→</span> <span className="text-accent">HTTP 402</span>{" "}
              <span className="text-muted">Payment Required</span>
              {"\n"}Firmando 0.01 USDC…
              {"\n"}Con pago <span className="text-muted">→</span> <span className="text-brand">HTTP 200</span>
              {"\n"}
              <span className="text-muted">{"{"}</span> par: <span className="text-emerald-200">&quot;USD/COP&quot;</span>, valor:{" "}
              <span className="text-emerald-200">3174.67</span> <span className="text-muted">{"}"}</span>
              {"\n"}
              <span className="text-brand">✓</span> Pago liquidado en Base Sepolia
            </pre>
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="border-y border-line bg-surface/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
          {[
            ["Los agentes no tienen tarjeta", "Un agente de IA no puede llenar un formulario de pago, crear una cuenta ni guardar una API key por cada servicio."],
            ["Cobrar desde LATAM es caro", "Recibir pagos del exterior cuesta entre 5% y 7% en comisiones, y los micropagos de centavos son imposibles."],
            ["x402 lo resuelve", "Un estándar abierto sobre HTTP: la API pide pago, el agente paga en USDC y listo. Puente402 lo hace fácil para ti."],
          ].map(([t, d], i) => (
            <div key={t} className="flex flex-col gap-2">
              <span className={`font-mono text-sm ${i === 2 ? "text-brand" : "text-accent"}`}>0{i + 1}</span>
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="leading-7 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-semibold tracking-tight">Cómo funciona un pago</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Todo ocurre en una sola petición HTTP, en unos 2 segundos. Así viaja el dinero:
        </p>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {flujo.map((f) => (
            <li key={f.n} className="relative flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/15 font-mono text-brand">{f.n}</span>
              <h3 className="font-semibold">{f.titulo}</h3>
              <p className="text-sm leading-6 text-muted">{f.texto}</p>
              <code className="mt-auto w-fit rounded-md bg-black/50 px-2 py-1 font-mono text-xs text-emerald-200">{f.tag}</code>
            </li>
          ))}
        </ol>
      </section>

      {/* PASO A PASO */}
      <section id="paso-a-paso" className="scroll-mt-20 border-t border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Paso a paso: cobra tu primera llamada</h2>
          <p className="mt-3 max-w-2xl text-muted">
            En unos 5 minutos pasas de tener una API normal a tener un servicio que los agentes pagan solos.
          </p>
          <div className="mt-14 flex flex-col gap-14">
            {pasos.map((p, i) => (
              <div key={p.titulo} className="grid gap-6 md:grid-cols-[auto_1fr_1fr] md:gap-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-lg font-semibold text-black">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-semibold">{p.titulo}</h3>
                  <p className="leading-7 text-muted">{p.texto}</p>
                  <p className="rounded-lg border-l-2 border-accent bg-accent/5 px-3 py-2 text-sm text-accent/90">{p.tip}</p>
                </div>
                <Code>{p.code}</Code>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Link href="/dashboard" className="rounded-full bg-brand px-8 py-3 font-medium text-black hover:bg-brand-strong">
              Hacerlo ahora en el dashboard →
            </Link>
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="grid gap-10 rounded-3xl border border-brand/25 bg-gradient-to-br from-brand/10 to-transparent p-8 md:grid-cols-2 md:p-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold tracking-tight">Pruébalo: ya hay un servicio en vivo</h2>
            <p className="leading-7 text-muted">
              <code className="font-mono text-foreground">/api/trm</code> devuelve la TRM oficial USD/COP de Colombia a{" "}
              <strong className="text-foreground">$0.01 por consulta</strong>. Ábrelo en el navegador y verás el cobro
              402; con un agente con USDC de prueba, verás los datos.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/api/trm" className="rounded-full border border-line bg-background px-5 py-2 text-sm hover:bg-surface">
                Ver la respuesta 402 →
              </a>
              <a
                href={`https://sepolia.basescan.org/tx/${TX_DEMO}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-background px-5 py-2 text-sm hover:bg-surface"
              >
                Ver un pago real en BaseScan ↗
              </a>
            </div>
          </div>
          <Code>{`curl -i https://puente402.vercel.app/api/trm

HTTP/1.1 402 Payment Required
payment-required: eyJ4NDAyVmVyc2lvbiI6Mi…

→ precio: 10000 (0.01 USDC)
→ red:    eip155:84532 (Base Sepolia)
→ pagar a: 0x5BAE…daDE7`}</Code>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-3xl font-semibold tracking-tight">Preguntas frecuentes</h2>
          <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-surface">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                  {f.q}
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-7 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-line bg-surface px-6 py-16 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight">
            La economía de los agentes ya empezó. Que LATAM cobre desde el día uno.
          </h2>
          <Link href="/dashboard" className="rounded-full bg-brand px-8 py-3 font-medium text-black hover:bg-brand-strong">
            Registrar mi primera API
          </Link>
        </div>
      </section>
    </main>
  );
}
