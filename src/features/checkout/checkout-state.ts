import type { ColombiaDepartment } from "@/data/colombia-places";
import type { CartLine } from "@/lib/cart/build-lines";

export type CheckoutDepartment = Pick<ColombiaDepartment, "code" | "name">;

export type CheckoutFormState = {
  departmentCode: string;
  city: string;
  shippingAmount: number | null;
  loadingQuote: boolean;
  submitting: boolean;
  error: string | null;
  acceptTerms: boolean;
};

export type CheckoutSuccessState = {
  shopOrderId?: string;
  storeOrderId?: string;
  /** Camino A: simulación local sin cobro ni persistencia. */
  demo?: boolean;
};

export type CheckoutAction =
  | { type: "department_change"; code: string }
  | { type: "city_change"; city: string }
  | { type: "quote_loading"; loading: boolean }
  | { type: "quote_result"; amount: number | null }
  | { type: "submit_start" }
  | { type: "submit_error"; message: string }
  | { type: "accept_terms"; value: boolean };

export const initialCheckoutFormState: CheckoutFormState = {
  departmentCode: "",
  city: "",
  shippingAmount: null,
  loadingQuote: false,
  submitting: false,
  error: null,
  acceptTerms: false,
};

export function checkoutFormReducer(
  state: CheckoutFormState,
  action: CheckoutAction,
): CheckoutFormState {
  switch (action.type) {
    case "department_change":
      return {
        ...state,
        departmentCode: action.code,
        city: "",
        shippingAmount: null,
        error: null,
      };
    case "city_change":
      return { ...state, city: action.city, error: null };
    case "quote_loading":
      return { ...state, loadingQuote: action.loading };
    case "quote_result":
      return {
        ...state,
        shippingAmount: action.amount,
        loadingQuote: false,
      };
    case "submit_start":
      return { ...state, submitting: true, error: null };
    case "submit_error":
      return { ...state, submitting: false, error: action.message };
    case "accept_terms":
      return { ...state, acceptTerms: action.value };
    default:
      return state;
  }
}

export function buildQuoteLines(lines: CartLine[]) {
  return lines.map((line) => ({
    productId: line.product.id,
    quantity: line.item.quantity,
    size: line.item.size,
  }));
}
