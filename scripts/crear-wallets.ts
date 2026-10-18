// Genera dos wallets de PRUEBA (testnet): una para cobrar y otra para el agente que paga.
// Uso: npm run wallets  -> copia la salida a .env.local
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";

const cobro = privateKeyToAccount(generatePrivateKey());
const agenteKey = generatePrivateKey();
const agente = privateKeyToAccount(agenteKey);

console.log(`# Solo para testnet. No uses estas llaves con fondos reales.
PAY_TO_ADDRESS=${cobro.address}
AGENT_PRIVATE_KEY=${agenteKey}
# Agente (fondéalo con USDC de prueba en https://faucet.circle.com, red Base Sepolia): ${agente.address}`);
