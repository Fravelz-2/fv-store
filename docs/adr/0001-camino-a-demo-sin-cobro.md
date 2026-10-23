# ADR 0001 — Camino A Demo (sin cobro)

- **Status:** Accepted
- **Date:** 2026-07-15
- **Ticket:** L8-2
- **Decision makers:** Fravelz (Lab agent plan 12 Oleada 4)

## Context

Guide `08-tienda-fv.md` offers two paths:

| Path                          | Intent                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------- |
| **Camino A — Vitrina/Lab**    | Badge “Checkout demo”; sin cobro; PDP/carrito como evidencia UI + honestidad. |
| **Camino B — Micro-comercio** | 1 SKU, Mercado Pago cobrando, webhook, fulfillment, legal mínimo.             |

Oleada 4 (plan 12 §6.L Tienda) caps labs at an honest ~7–8. Shipping half-done Mercado Pago would oversell “e-commerce fullstack” without ops evidence.

## Decision

**Camino A only.** This repo is a **Demo / vitrina** storefront.

### Frozen (out of scope)

- Mercado Pago (sandbox or prod) and any real charge path
- Persisted orders / buyer PII as product truth
- Pitching Firebase Auth + Firestore as hired proof of payments
- Featured portfolio claim as a commerce product
- Fake urgency / fake multi-SKU inventory

### In scope (Demo craft)

- PDP + cart + checkout UI
- Inevitable **demo sin cobro** banner (`role="status"`)
- Local cart (`localStorage`); checkout simulation without payment
- Product photos and a11y on form + banner
- README that says **vitrina / Lab** explicitly
- Optional Firebase client only if env is set — not on Camino A critical path

## Consequences

- **Positive:** Visitor understands “no cobro” in ~10 seconds; demo script fits 2 minutes.
- **Positive:** Scorecard stays honest (~7–8); no Mercado Pago half-integration.
- **Negative:** Domain/ops/hired stay below a real micro-store by design.
- **Revisit:** Only with a new ADR that opens Camino B (MP webhook + stock + legal).

## Alternatives considered

| Option                                                 | Why not                                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| Camino B now                                           | Exceeds Oleada 4 lab charter; needs webhook + fulfillment + legal |
| Ambiguous checkout (“Confirmar pedido”) without banner | Explicit antipattern — never ambiguous charge                     |
| Keep Firebase in client critical path unused           | Hurts LCP/honesty; gate or drop from bundle                       |

## References

- Plan 12 §6.L Tienda L8-1…L8-5
- Guide `08-tienda-fv.md` §3–§6 Camino A
- Banner: `src/features/checkout/components/DemoNoChargeBanner.tsx`
