import { Suspense } from 'react'
import InventoryAdjustmentPage from '@/components/pages/InventoryPage'

export default function Page() {
    return (
        <Suspense fallback={null}>
            <InventoryAdjustmentPage />
        </Suspense>
    )
}