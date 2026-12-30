import { describe, expect, it } from "vitest";

import { shouldShowAppPromo } from "./app-promo";

describe("shouldShowAppPromo", () => {
  it("se muestra al entrar en la tienda", () => {
    expect(shouldShowAppPromo("/")).toBe(true);
  });

  it("no interrumpe la compra ni el acceso", () => {
    expect(shouldShowAppPromo("/checkout")).toBe(false);
    expect(shouldShowAppPromo("/carrito")).toBe(false);
    expect(shouldShowAppPromo("/iniciar-sesion")).toBe(false);
  });
});
