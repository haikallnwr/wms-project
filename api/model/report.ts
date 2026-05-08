import { Prisma, PurchaseOrderStatus } from "@prisma/client"

type reportPurchaseOrderPayload = Prisma.purchase_ordersGetPayload<{
    select: {
        id: true,
        code: true,
        remarks: true,
        updated_at: true,
        created_at: true,
        status: true
        warehouse: {
            select: {
                name: true
            }
        },
        supplier: {
            select: {
                name: true
            }
        },
        purchaseOrderDetails: {
            select: {
                item: {
                    select: {
                        item_brand: true,
                        item_name: true,
                        sku: true
                    }
                },
                qty: true,
            },
        }
    }
}>

export type ReportPurchaseOrderQuery = {
    from_date: Date
    to_date: Date
    item_ids?: number[]
    warehouse_ids?: number[]
    status?: PurchaseOrderStatus[]
}

export type ItemReportResponse = {
    sku: string
    item_name: string
    item_brand: string
    order_qty: number
}

export type ReportPurchaseOrderResponse = {
    id: number
    code: string
    supplier_name: string
    warehouse_name: string
    status: PurchaseOrderStatus
    created_at: Date
    updated_at: Date
    remarks: string
    items: ItemReportResponse[]
}

export function toReportPurchaseOrderResponse(payloads: reportPurchaseOrderPayload[]): ReportPurchaseOrderResponse[] {
    return payloads.map((payload) => ({
        id: payload.id,
        code: payload.code,
        supplier_name: payload.supplier.name,
        warehouse_name: payload.warehouse.name,
        status: payload.status,
        remarks: payload.remarks,
        created_at: payload.created_at,
        updated_at: payload.updated_at,
        items: payload.purchaseOrderDetails.map((item) => ({
            item_name: item.item.item_name,
            item_brand: item.item.item_brand,
            order_qty: item.qty,
            sku: item.item.sku
        }))
    }))
}