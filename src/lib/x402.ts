import { x402ResourceServer } from "@x402/next";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";

// Base Sepolia (testnet) por defecto. Mainnet: eip155:8453 + facilitador CDP.
export const NETWORK = (process.env.X402_NETWORK ?? "eip155:84532") as `${string}:${string}`;
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL ?? "https://x402.org/facilitator";

const payTo = process.env.PAY_TO_ADDRESS;
if (!payTo) {
  throw new Error("Falta PAY_TO_ADDRESS en .env.local (wallet que recibe los pagos)");
}
export const PAY_TO = payTo as `0x${string}`;

const facilitatorClient = new HTTPFacilitatorClient({ url: FACILITATOR_URL });

export const resourceServer = new x402ResourceServer(facilitatorClient).register(
  NETWORK,
  new ExactEvmScheme(),
);
