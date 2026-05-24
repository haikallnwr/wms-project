import { Suspense } from "react";
import ReceiveItemPage from "@/components/pages/ReceiveItemPage";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ReceiveItemPage />
    </Suspense>
  );
}
