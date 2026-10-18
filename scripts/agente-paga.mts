// Agente de ejemplo: llama al endpoint, recibe 402, firma el pago en USDC y reintenta.
// Uso: npm run agente
import { config } from "dotenv";
import { wrapFetchWithPaymentFromConfig, decodePaymentResponseHeader } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

config({ path: ".env.local" });

const { AGENT_PRIVATE_KEY, API_URL = "http://localhost:3000/api/trm" } = process.env;
if (!AGENT_PRIVATE_KEY) {
  console.error("Falta AGENT_PRIVATE_KEY en .env.local. Ejecuta: npm run wallets");
  process.exit(1);
}

const account = privateKeyToAccount(AGENT_PRIVATE_KEY as `0x${string}`);
console.log(`Agente: ${account.address}`);

// 1) Sin pago: debe responder 402
const sinPago = await fetch(API_URL);
console.log(`Sin pago -> HTTP ${sinPago.status}`);

// 2) Con pago automático x402
const fetchConPago = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:*", client: new ExactEvmScheme(account) }],
});

const res = await fetchConPago(API_URL);
console.log(`Con pago -> HTTP ${res.status}`);

if (res.status === 402) {
  const required = res.headers.get("PAYMENT-REQUIRED");
  const motivo = required ? JSON.parse(Buffer.from(required, "base64").toString()).error : "desconocido";
  console.error(`Pago rechazado: ${motivo}`);
  if (String(motivo).includes("insufficient_balance")) {
    console.error(`Fondea ${account.address} con USDC de prueba (Base Sepolia) en https://faucet.circle.com`);
  }
  process.exit(1);
}
console.log("Respuesta:", await res.json());

const header = res.headers.get("PAYMENT-RESPONSE");
if (header) {
  const pago = decodePaymentResponseHeader(header);
  console.log("Pago liquidado:", pago);
  if ("transaction" in pago && pago.transaction) {
    console.log(`Ver en explorer: https://sepolia.basescan.org/tx/${pago.transaction}`);
  }
}
