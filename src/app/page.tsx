import { ArrowRightIcon, CheckIcon, LinkExternalIcon, LightBulbIcon, PlusIcon, TerminalIcon } from "@primer/octicons-react";
import { Reveal } from "@/components/Reveal";
import { Badge, ButtonLink, Eyebrow, SectionHeading, buttonClass } from "@/components/ui";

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

const container = "mx-auto max-w-[1200px] px-5 md:px-12";
const section = "border-b border-line py-14 md:py-20 scroll-mt-[84px]";

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto border border-line bg-surface p-4 font-mono text-[13px] leading-6 text-ink">
      {children}
    </pre>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className={`relative grid gap-12 pb-14 pt-16 md:pb-20 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:items-center ${container}`}>
          <div className="flex flex-col gap-6">
            <Badge live>Testnet en vivo · Base Sepolia</Badge>
            <h1 className="font-display text-[clamp(36px,4.8vw,68px)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
              Tu API cobra sola a los <em>agentes de IA.</em>
              <br />
              <span className="mt-3 block text-[0.5em] leading-[1.15] tracking-[-0.03em] text-muted">En dólares digitales. Desde LATAM.</span>
            </h1>
            <p className="max-w-xl text-[18px] leading-[1.7] text-muted">
              Puente402 convierte cualquier API en un servicio de pago por uso para agentes de IA. Sin cuentas, sin
              tarjetas, sin contratos: el agente paga centavos en USDC y recibe tu respuesta en segundos.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/dashboard" size="lg">
                Empezar ahora — es gratis
              </ButtonLink>
              <a href="#paso-a-paso" className={buttonClass("secondary", "lg")}>
                Ver el paso a paso
              </a>
            </div>
          </div>

          {/* Terminal */}
          <div className="border border-line bg-white">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <TerminalIcon size={14} className="text-label" />
              <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-label">agente-paga.mts</span>
            </div>
            <pre className="overflow-x-auto bg-surface p-5 font-mono text-[13px] leading-7 text-ink">
              <span className="text-label">$ npm run agente</span>
              {"\n"}Sin pago <span className="text-label">→</span> <span className="font-semibold">HTTP 402</span>{" "}
              <span className="text-label">Payment Required</span>
              {"\n"}Firmando 0.01 USDC…
              {"\n"}Con pago <span className="text-label">→</span> <span className="font-semibold text-ok">HTTP 200</span>
              {"\n"}
              <span className="text-label">{"{"}</span> par: <span className="text-blue">&quot;USD/COP&quot;</span>, valor:{" "}
              <span className="text-blue">3174.67</span> <span className="text-label">{"}"}</span>
              {"\n"}
              <CheckIcon size={14} className="inline text-ok" /> Pago liquidado en Base Sepolia
            </pre>
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className="border-b border-line bg-surface">
        <div className={`grid gap-0 py-0 md:grid-cols-3 ${container}`}>
          {[
            ["Los agentes no tienen tarjeta", "Un agente de IA no puede llenar un formulario de pago, crear una cuenta ni guardar una API key por cada servicio."],
            ["Cobrar desde LATAM es caro", "Recibir pagos del exterior cuesta entre 5% y 7% en comisiones, y los micropagos de centavos son imposibles."],
            ["x402 lo resuelve", "Un estándar abierto sobre HTTP: la API pide pago, el agente paga en USDC y listo. Puente402 lo hace fácil para ti."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="flex flex-col gap-3 border-b border-line py-10 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <span className="font-mono text-[12px] tracking-[0.1em] text-ink">0{i + 1}</span>
              <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-ink">{t}</h3>
              <p className="leading-7 text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section id="como-funciona" className={section}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              number="01"
              eyebrow="Cómo funciona"
              title="Cómo funciona un"
              titleItalic="pago."
              subtitle="Todo ocurre en una sola petición HTTP, en unos 2 segundos. Así viaja el dinero:"
            />
          </Reveal>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {flujo.map((f, i) => (
              <li key={f.n}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="card-lift relative flex h-full flex-col gap-3 border border-line bg-white p-6 md:p-7">
                    <span className="font-mono text-[12px] tracking-[0.1em] text-ink">0{f.n}</span>
                    <h3 className="font-display text-[20px] font-medium tracking-[-0.02em]">{f.titulo}</h3>
                    <p className="text-[15px] leading-6 text-muted">{f.texto}</p>
                    <code className="mt-auto w-fit border border-line bg-surface px-2 py-1 font-mono text-[12px] text-ink">{f.tag}</code>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PASO A PASO */}
      <section id="paso-a-paso" className={`${section} bg-surface`}>
        <div className={container}>
          <Reveal>
            <SectionHeading
              number="02"
              eyebrow="Paso a paso"
              title="Paso a paso: cobra tu primera"
              titleItalic="llamada."
              subtitle="En unos 5 minutos pasas de tener una API normal a tener un servicio que los agentes pagan solos."
            />
          </Reveal>
          <div className="flex flex-col">
            {pasos.map((p, i) => (
              <Reveal key={p.titulo}>
                <div className="grid gap-6 border-t border-line py-10 md:grid-cols-[80px_1fr_1fr] md:gap-10">
                  <span className="font-display text-[44px] font-medium leading-none tracking-[-0.04em] text-ink">
                    0{i + 1}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-[24px] font-medium tracking-[-0.03em]">{p.titulo}</h3>
                    <p className="leading-7 text-muted">{p.texto}</p>
                    <p className="flex gap-2 border-l-2 border-ink bg-white px-3 py-2 text-sm text-muted">
                      <LightBulbIcon size={16} className="mt-0.5 shrink-0 text-ink" />
                      <span>{p.tip}</span>
                    </p>
                  </div>
                  <Code>{p.code}</Code>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 flex justify-center border-t border-line pt-12">
            <ButtonLink href="/dashboard" size="lg">
              Hacerlo ahora en el dashboard <ArrowRightIcon size={16} />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className={section}>
        <div className={container}>
          <Reveal>
            <div className="grid gap-10 border border-ink bg-white p-6 md:grid-cols-2 md:p-12">
              <div className="flex flex-col gap-4">
                <Eyebrow number="03">Demo en vivo</Eyebrow>
                <h2 className="font-display text-[clamp(30px,4vw,48px)] font-medium leading-[1.04] tracking-[-0.04em]">
                  Pruébalo: ya hay un servicio <em>en vivo.</em>
                </h2>
                <p className="leading-7 text-muted">
                  <code className="font-mono text-ink">/api/trm</code> devuelve la TRM oficial USD/COP de Colombia a{" "}
                  <strong className="text-ink">$0.01 por consulta</strong>. Ábrelo en el navegador y verás el cobro
                  402; con un agente con USDC de prueba, verás los datos.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="/api/trm" className={buttonClass("primary")}>
                    Ver la respuesta 402 <ArrowRightIcon size={16} />
                  </a>
                  <a
                    href={`https://sepolia.basescan.org/tx/${TX_DEMO}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("box")}
                  >
                    Ver un pago real en BaseScan <LinkExternalIcon size={14} />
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
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${section} bg-surface`}>
        <div className={container}>
          <Reveal>
            <SectionHeading number="04" eyebrow="FAQ" title="Preguntas" titleItalic="frecuentes." />
          </Reveal>
          <Reveal>
            <div className="max-w-3xl divide-y divide-line border border-line bg-white">
              {faqs.map((f) => (
                <details key={f.q} className="group p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[18px] font-medium tracking-[-0.02em]">
                    {f.q}
                    <PlusIcon size={16} className="shrink-0 text-muted transition group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 leading-7 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink py-14 text-white md:py-20">
        <div className="bg-grid-inverse pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className={`relative flex flex-col items-start gap-8 ${container}`}>
          <h2 className="max-w-3xl font-display text-[clamp(32px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.04em]">
            La economía de los agentes ya empezó. Que LATAM cobre <em>desde el día uno.</em>
          </h2>
          <ButtonLink href="/dashboard" variant="inverse" size="lg">
            Registrar mi primera API
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
