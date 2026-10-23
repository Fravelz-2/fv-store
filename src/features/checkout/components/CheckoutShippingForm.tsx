import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CheckoutDepartment } from "@/features/checkout/checkout-state";
import { cn } from "@/lib/cn";

type CheckoutShippingFormProps = {
  departments: CheckoutDepartment[];
  cities: string[];
  departmentCode: string;
  city: string;
  acceptTerms: boolean;
  submitting: boolean;
  error: string | null;
  className?: string;
  onDepartmentChange: (code: string) => void;
  onCityChange: (city: string) => void;
  onAcceptTermsChange: (value: boolean) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
};

export function CheckoutShippingForm({
  departments,
  cities,
  departmentCode,
  city,
  acceptTerms,
  submitting,
  error,
  className,
  onDepartmentChange,
  onCityChange,
  onAcceptTermsChange,
  onSubmit,
}: CheckoutShippingFormProps) {
  const termsError = Boolean(error && !acceptTerms);
  const selectClassName =
    "border-fv-border bg-fv-bg text-fv-text h-11 w-full rounded-lg border px-3 text-sm";

  return (
    <form
      onSubmit={onSubmit}
      className={cn("space-y-6 lg:col-span-3", className)}
      noValidate={false}
      aria-describedby="checkout-demo-note"
    >
      <p id="checkout-demo-note" className="text-fv-text-muted text-sm">
        Demo Camino A: los datos del formulario no se guardan ni se envían a un
        procesador de pagos.
      </p>

      <fieldset className="border-fv-border bg-fv-surface space-y-4 rounded-lg border p-6">
        <legend className="text-fv-text px-1 text-lg font-semibold">
          Datos de envío
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre" className="mb-1 block text-sm font-medium">
              Nombre
            </label>
            <Input
              id="nombre"
              name="nombre"
              required
              autoComplete="given-name"
              aria-required="true"
            />
          </div>
          <div>
            <label
              htmlFor="apellidos"
              className="mb-1 block text-sm font-medium"
            >
              Apellidos
            </label>
            <Input
              id="apellidos"
              name="apellidos"
              required
              autoComplete="family-name"
              aria-required="true"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="telefono"
              className="mb-1 block text-sm font-medium"
            >
              Teléfono / WhatsApp
            </label>
            <Input
              id="telefono"
              name="telefono"
              required
              type="tel"
              autoComplete="tel"
              aria-required="true"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email (opcional)
            </label>
            <Input id="email" name="email" type="email" autoComplete="email" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="departamento"
              className="mb-1 block text-sm font-medium"
            >
              Departamento
            </label>
            <select
              id="departamento"
              required
              aria-required="true"
              value={departmentCode}
              onChange={(event) => onDepartmentChange(event.target.value)}
              className={selectClassName}
            >
              <option value="">Selecciona...</option>
              {departments.map((department) => (
                <option key={department.code} value={department.code}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ciudad" className="mb-1 block text-sm font-medium">
              Ciudad
            </label>
            <select
              id="ciudad"
              required
              aria-required="true"
              value={city}
              disabled={!departmentCode}
              onChange={(event) => onCityChange(event.target.value)}
              className={cn(selectClassName, "disabled:opacity-50")}
              aria-describedby={!departmentCode ? "ciudad-hint" : undefined}
            >
              <option value="">Selecciona...</option>
              {cities.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
            {!departmentCode && (
              <p id="ciudad-hint" className="text-fv-text-muted mt-1 text-xs">
                Elige un departamento primero.
              </p>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="direccion" className="mb-1 block text-sm font-medium">
            Dirección
          </label>
          <Input
            id="direccion"
            name="direccion"
            required
            autoComplete="street-address"
            aria-required="true"
          />
        </div>
        <div>
          <label htmlFor="barrio" className="mb-1 block text-sm font-medium">
            Barrio (opcional)
          </label>
          <Input id="barrio" name="barrio" autoComplete="address-level3" />
        </div>
        <div>
          <label htmlFor="notas" className="mb-1 block text-sm font-medium">
            Notas para el mensajero
          </label>
          <Input id="notas" name="notas" />
        </div>
      </fieldset>

      <fieldset className="border-fv-border bg-fv-surface space-y-4 rounded-lg border p-6">
        <legend className="text-fv-text px-1 text-lg font-semibold">
          Confirmación
        </legend>
        <label
          htmlFor="accept-terms"
          className="flex items-start gap-2 text-sm"
        >
          <input
            id="accept-terms"
            type="checkbox"
            checked={acceptTerms}
            onChange={(event) => onAcceptTermsChange(event.target.checked)}
            className="mt-1"
            aria-invalid={termsError}
            aria-describedby={
              termsError ? "checkout-terms-error" : "checkout-terms-hint"
            }
          />
          <span className="text-fv-text-muted">
            Acepto los{" "}
            <Link
              href="/legal/terminos"
              className="text-fv-accent-text underline"
            >
              términos y condiciones
            </Link>{" "}
            y la{" "}
            <Link
              href="/legal/privacidad"
              className="text-fv-accent-text underline"
            >
              política de privacidad
            </Link>
            .
          </span>
        </label>
        <p id="checkout-terms-hint" className="text-fv-text-muted text-xs">
          Requerido para simular el checkout. No implica un contrato de compra
          real en esta demo.
        </p>
      </fieldset>

      {error && (
        <p
          id={termsError ? "checkout-terms-error" : "checkout-error"}
          className="text-fv-negative text-sm"
          role="alert"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="w-full sm:w-auto"
      >
        {submitting ? "Simulando..." : "Simular pedido (demo sin cobro)"}
      </Button>
    </form>
  );
}
