# Puente402 — Plan de proyecto (v0.1)

> Nombre de trabajo. Fecha: 2026-10-18.

## 1. Visión

**Agentes de IA que cobran y pagan en dólares digitales, construido desde LATAM.**

Cualquier desarrollador latinoamericano convierte su API, dataset o agente en un servicio de
pago por uso para agentes de IA (protocolo x402, USDC en Base) y retira sus ganancias a
moneda local (COP primero).

- **Lado oferta (1):** pasarela x402 — "Stripe para agentes".
- **Lado retiro (2):** USDC → pesos colombianos, sin el 5–7% de las remesas tradicionales.

## 2. Usuarios

| Usuario | Dolor | Qué le damos |
|---|---|---|
| Dev / creador LATAM con una API o agente | No sabe cobrar a agentes; cobrar del exterior es caro | Endpoint de pago en 5 min + retiro a COP |
| Dueño de agente IA (cualquier país) | Su agente no puede pagar APIs sin tarjeta ni cuenta | SDK cliente + wallet con límites de gasto |
| (Fase 3) Empresas | Encontrar servicios confiables para sus agentes | Marketplace con reputación |

## 3. Arquitectura

```
Agente IA ──HTTP──▶ Proxy Puente402 ──▶ API del creador
   │   ◀── 402 + requisitos de pago ──┘
   │── firma pago USDC (off-chain) ──▶ Facilitador x402 ──▶ liquida on-chain (Base)
   │
Dashboard (Next.js) ◀── Supabase (endpoints, precios, logs, ganancias)
Retiros: USDC ──▶ socio off-ramp ──▶ cuenta bancaria / Nequi (COP)
```

**Stack**
- Frontend + proxy: Next.js en Vercel, `@x402/next` (middleware `paymentProxy`) + `@x402/evm`.
- Cliente/SDK: TypeScript sobre `@x402/fetch`; servidor MCP para que Claude y otros agentes paguen.
- Datos/auth: Supabase (Postgres + RLS + auth).
- Red: Base Sepolia (`eip155:84532`) en desarrollo → Base mainnet (`eip155:8453`).
- Facilitador: x402.org en testnet → Coinbase CDP en mainnet.
- Wallets: smart wallets con login por email (sin seed phrase para el usuario).

> Ojo: el paquete `x402` sin scope es v1 (deprecado). Usar paquetes `@x402/*` v2 y validar
> versiones contra la documentación oficial antes de empezar.

## 4. Fases

### Fase 0 — Validación (semana 0–1)
- [ ] Hablar con 10–15 devs LATAM: ¿tienen algo que vender a agentes? ¿cómo cobran hoy?
- [ ] Prueba técnica: un endpoint x402 en Base Sepolia pagado por un script.
- [ ] Revisar opciones de off-ramp en Colombia (exchanges locales / APIs de pago con licencia).
- **Salida:** decisión go/no-go y 3 creadores piloto.

### Fase 1 — MVP pasarela (semanas 1–4)
- [ ] Registro/login (Supabase).
- [ ] "Agregar endpoint": URL origen + precio por llamada + wallet de cobro → URL proxy pagable.
- [ ] Proxy x402 que verifica pago, reenvía la petición y registra la llamada.
- [ ] Dashboard: llamadas, ingresos, errores.
- [ ] SDK cliente (`npm i puente402`) + ejemplo de agente que paga.
- [ ] Servidor MCP: "paga y llama a este servicio" con tope de gasto.
- [ ] Docs + landing en español e inglés.
- **Salida:** 3 pilotos cobrando en testnet; demo grabada.

### Fase 2 — Dinero real + retiro a COP (semanas 5–8)
- [ ] Migrar a Base mainnet + facilitador CDP.
- [ ] Integrar socio off-ramp (USDC → COP a cuenta bancaria/Nequi). Nosotros **no** custodiamos
      pesos: el socio con licencia hace KYC y conversión.
- [ ] Opción "ahorrar en USDC" (no retirar) — en LATAM ahorrar en dólares es la killer app.
- [ ] Límites de gasto, alertas, auditoría del código de pagos.
- **Salida:** primeros USD reales cobrados y retirados a pesos.

### Fase 3 — Marketplace (mes 3+)
- [ ] Directorio público de servicios pagables por agentes (descubrible vía MCP).
- [ ] Reputación: uptime, latencia, reseñas on-chain.
- [ ] Expandir retiros a MXN, ARS, BRL.

## 5. Modelo de negocio
- Comisión del 1–2% por transacción pagada (sobre volumen).
- Spread/comisión pequeña en retiros a moneda local (compartida con el socio).
- Plan Pro: analítica, dominios propios, soporte.

## 6. Métricas clave
- Endpoints activos · llamadas pagadas/semana · volumen USDC · % retirado a COP · creadores con ingresos > $0.

## 7. Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Regulación cripto/cambiaria en Colombia | No custodiar fiat; operar con socio licenciado; asesoría legal antes de Fase 2 |
| Seguridad de pagos | Código mínimo propio en la ruta de dinero, usar libs oficiales, auditoría, límites de gasto |
| Mercado de agentes aún pequeño | Empezar con nicho concreto (APIs de datos LATAM: finanzas, clima, legal) |
| Competencia de Coinbase/Stripe | Diferenciarse en LATAM: español, retiro local, servicios regionales |
| Protocolo cambia (v1→v2) | Encapsular x402 detrás de una capa propia |

## 8. Primeros pasos (esta semana)
1. Crear repo `puente402` (Next.js + Supabase) y proyecto en Vercel.
2. Prueba técnica: endpoint x402 en Base Sepolia + script cliente que paga con USDC de prueba (faucet de Circle).
3. Lista de 15 devs para entrevistas de validación.
4. Escoger el nicho del primer piloto.
