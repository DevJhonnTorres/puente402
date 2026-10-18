const ejemplo = `import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";

const fetchConPago = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:*", client: new ExactEvmScheme(cuenta) }],
});

const res = await fetchConPago("https://puente402.app/api/trm");`;

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-10 px-8 py-24">
        <header className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
            Testnet · Base Sepolia
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">Puente402</h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Convierte tu API en un servicio que los agentes de IA pagan por uso, en USDC, con el protocolo x402.
            Hecho desde LATAM.
          </p>
        </header>

        <section className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-zinc-950">
          <h2 className="text-xl font-semibold text-black dark:text-zinc-50">Servicio demo: TRM USD/COP</h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            <code className="font-mono">GET /api/trm</code> · $0.01 por consulta. Sin pago responde{" "}
            <code className="font-mono">402 Payment Required</code>; un agente con USDC paga y recibe la tasa oficial.
          </p>
          <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">{ejemplo}</pre>
        </section>
      </main>
    </div>
  );
}
