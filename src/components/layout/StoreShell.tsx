import { StoreFooter } from "@/components/layout/StoreFooter";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { SkipToMain } from "@/components/layout/SkipToMain";
import { AppPromoModal } from "@/features/app-promo/AppPromoModal";

export function StoreShell({
  children,
  banner,
}: {
  children: React.ReactNode;
  banner?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipToMain />
      <div className="fv-tricolor-stripe h-1 shrink-0" aria-hidden />
      <StoreHeader />
      {banner}
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <StoreFooter />
      <AppPromoModal />
    </div>
  );
}
