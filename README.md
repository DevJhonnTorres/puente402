# Puente402

Pasarela para que agentes de IA paguen por uso de APIs en USDC (protocolo [x402](https://x402.org) v2),
hecha desde LATAM. Ver [PLAN.md](PLAN.md).

## Estado: prueba técnica (Fase 0)

- `GET /api/trm`: TRM oficial USD/COP, protegida con `withX402` a $0.01 por consulta (Base Sepolia).
  El pago solo se liquida si la respuesta es exitosa (status < 400).
- `scripts/agente-paga.mts`: agente que recibe el 402, firma el pago en USDC y obtiene la respuesta.

## Correrlo

```bash
npm install
npm run wallets > .env.local        # genera wallets de PRUEBA (cobro + agente)
# añade a .env.local: API_URL=http://localhost:3000/api/trm
npm run build && npm start          # servidor en :3000
```

1. Fondea la dirección del agente (impresa en `.env.local`) con USDC de prueba en
   https://faucet.circle.com, red **Base Sepolia**.
2. En otra terminal: `npm run agente`

Salida esperada: `Sin pago -> HTTP 402`, `Con pago -> HTTP 200`, la TRM y el hash de la transacción en BaseScan.

> Nota: si defines `TRM_PRICE` en `.env.local`, escapa el `$` (`TRM_PRICE=\$0.01`); Next expande variables.

## Stack
Next.js 16 · `@x402/next` · `@x402/evm` · `@x402/fetch` · viem · facilitador x402.org (testnet).
