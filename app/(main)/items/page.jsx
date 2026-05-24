import { Suspense } from 'react'
import ItemsPage from '@/components/pages/ItemsPage'

export default function Page() {
    return (
        <Suspense fallback={null}>
            <ItemsPage />
        </Suspense>
    )
}