import { Suspense } from "react";
import PurchaseOrderPage from "@/components/pages/PurchaseOrderPage";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <PurchaseOrderPage />
    </Suspense>
  );
}
