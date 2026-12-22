import { beforeEach, describe, expect, it, vi } from "vitest";

import { isAdminSession } from "@/lib/admin/session";
import { GET } from "./route";

const { get } = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("@/lib/admin/session", () => ({ isAdminSession: vi.fn() }));
vi.mock("@/lib/firebase/admin", () => ({
  getAdminFirestore: () => ({
    collection: () => ({ orderBy: () => ({ get }) }),
  }),
}));

describe("GET /api/admin/orders", () => {
  beforeEach(() => vi.resetAllMocks());

  it("no consulta pedidos sin una sesión de administrador", async () => {
    vi.mocked(isAdminSession).mockResolvedValue(false);
    expect((await GET()).status).toBe(401);
    expect(get).not.toHaveBeenCalled();
  });

  it("calcula totales con la misma lectura que devuelve al panel", async () => {
    vi.mocked(isAdminSession).mockResolvedValue(true);
    get.mockResolvedValue({
      docs: [
        { id: "a", data: () => ({ uid: "1", status: "delivered", total: 20 }) },
        {
          id: "b",
          data: () => ({ uid: "2", status: "pending_confirmation", total: 40 }),
        },
      ],
    });

    const response = await GET();
    expect(get).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
    const { orders, stats } = await response.json();
    expect(orders).toHaveLength(2);
    expect(orders[0]).not.toHaveProperty("uid");
    expect(stats).toEqual({
      totalOrders: 2,
      pendingOrders: 1,
      totalRevenue: 20,
      currency: "COP",
    });
  });
});
