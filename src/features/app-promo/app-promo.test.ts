import { describe, expect, it } from "vitest";

import { shouldShowAppPromo } from "./app-promo";

const DAY = 24 * 60 * 60 * 1000;
const now = 100 * DAY;

describe("shouldShowAppPromo", () => {
  it("se muestra en la primera visita", () => {
    expect(shouldShowAppPromo("/", null, now)).toBe(true);
  });

  it("no vuelve a salir hasta siete días después de cerrarlo", () => {
    expect(shouldShowAppPromo("/", String(now - 6 * DAY), now)).toBe(false);
    expect(shouldShowAppPromo("/", String(now - 7 * DAY), now)).toBe(true);
  });

  it("no interrumpe la compra ni el acceso", () => {
    expect(shouldShowAppPromo("/checkout", null, now)).toBe(false);
    expect(shouldShowAppPromo("/carrito", null, now)).toBe(false);
    expect(shouldShowAppPromo("/iniciar-sesion", null, now)).toBe(false);
  });
});
