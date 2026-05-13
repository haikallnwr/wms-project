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

type reportReceiveItemPayload = Prisma.receive_item_detailsGetPayload<{
    select: {
        order_qty: true,
        outstanding_qty: true,
        receive_qty: true,
        remarks: true,
        item: {
            select: {
                item_name: true
            }
        },
        receive_item: {
            select: {
                receive_date: true,
                code: true,
                purchaseOrder: {
                    select: {
                        code: true,
                        supplier: {
                            select: {
                                name: true
                            }
                        },
                        warehouse: {
                            select: {
                                name: true
                            }
                        }
                    }
                },
                receive: {
                    select: {
                        full_name: true
                    }
                }
            }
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

export type ReportReceiveItemQuery = {
    from_date: Date
    to_date: Date
    item_ids?: number[]
    warehouse_ids?: number[]
    supplier_ids?: number[]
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

export type ReportReceiveItemResponse = {
    receive_code: string
    purchase_code: string
    item_name: string
    order_qty: number
    receive_qty: number
    oustanding_qty: number
    receive_by: string
    remarks: string
    supplier_name: string
    warehouse_name: string
    receive_date: Date
}
export type DSSRestockPriorityResponse = {
    rank: number
    item_id: number
    item_name: string
    warehouse: string
    begin_stock: number
    current_stock: number
    total_usage: number
    average_daily_usage: number
    reorder_point: number
    stock_gap: number
    saw_score: number
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
}

export type DSSPayload = {
    rank: number
    item_id: number
    item_name: string
    warehouse: string
    begin_stock: number
    current_stock: number
    total_usage: number
    average_daily_usage: number
    reorder_point: number
    stock_gap: number
    saw_score: number
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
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

export function toReportReceiveItemResponse(payloads: reportReceiveItemPayload[]): ReportReceiveItemResponse[] {
    return payloads.map((payload) => ({
        receive_date: payload.receive_item.receive_date,
        receive_code: payload.receive_item.code,
        purchase_code: payload.receive_item.purchaseOrder.code,
        warehouse_name: payload.receive_item.purchaseOrder.warehouse.name,
        supplier_name: payload.receive_item.purchaseOrder.supplier.name,
        item_name: payload.item.item_name,
        order_qty: payload.order_qty,
        receive_qty: payload.receive_qty,
        oustanding_qty: payload.outstanding_qty,
        receive_by: payload.receive_item.receive.full_name,
        remarks: payload.remarks
    }))
}

export function toDSSRestockItemResponse(item: DSSPayload): DSSRestockPriorityResponse {
    return {
        rank: item.rank,
        item_id: item.item_id,
        item_name: item.item_name,
        warehouse: item.warehouse,
        current_stock: item.current_stock,
        reorder_point: Number(item.reorder_point.toFixed(2)),
        stock_gap: Number(item.stock_gap.toFixed(2)),
        average_daily_usage: Number(item.average_daily_usage.toFixed(2)),
        begin_stock: item.begin_stock,
        total_usage: item.total_usage,
        saw_score: item.saw_score,
        priority: item.priority
    }
}