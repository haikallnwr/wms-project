import { Prisma, PurchaseOrderStatus } from "@prisma/client"
import dayjs from 'dayjs'

type purchaseOrderPayload = Prisma.purchase_ordersGetPayload<{
    include: {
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
                item_id: true,
                qty: true,
                item: {
                    select: {
                        item_name: true
                    }
                },
                outstanding_qty: true
            }
        }
    }
}>

type purchaseOrderMarkPOResponse = {
    id: number
    code: string
}

type receiveItemPayload = Prisma.receive_itemsGetPayload<{
    include: {
        purchaseOrder: {
            select: {
                code: true,
                warehouse_id: true
            }
        },
        receive: {
            select: {
                full_name: true
            }
        },
        receiveItemDetails: {
            select: {
                order_qty: true,
                outstanding_qty: true,
                receive_qty: true,
                remarks: true
                item: {
                    select: {
                        item_name: true,
                        id: true
                    }
                }
            }
        }
    }
}>

export type PurchaseOrderDetailRequest = {
    item_id: number
    qty: number
}

export type PurchaseOrderRequest = {
    warehouse_id: number
    supplier_id: number
    remarks: string
    order_details: PurchaseOrderDetailRequest[]
}

export type ReceiveItemDetailRequest = {
    item_id: number
    receive_qty: number
    order_qty: number
    outstanding_qty: number
    remarks: string
}

export type ReceiveItemRequest = {
    purchase_order_id: number
    receive_date: Date
    received_by: number
    remarks: string
    items: ReceiveItemDetailRequest[]
}

export type PurchaseOrderDetailResponse = {
    item_id: number
    item_name: string
    qty: number
    outstanding_qty: number
}

export type PurchaseOrderResponse = {
    id: number
    code: string
    warehouse_name: string
    supplier_name: string
    status: PurchaseOrderStatus
    remarks: string
    created_at: Date
    updated_at: Date
    order_details: PurchaseOrderDetailResponse[]
}

export type PurchaseOrderResponseMarkPO = {
    id: number
    code: string
}

export type ReceiveItemDetailResponse = {
    item_name: string
    receive_qty: number
    order_qty: number
    outstanding_qty: number
    remarks: string
}

export type ReceiveItemResponse = {
    id: number
    code: string
    purchase_order_code: string
    remarks: string
    receive_name: string
    receive_date: Date
    receive_details: ReceiveItemDetailResponse[]
}

export function toPurchaseOrderResponse(payload: purchaseOrderPayload): PurchaseOrderResponse {
    return {
        warehouse_name: payload.warehouse.name,
        status: payload.status,
        supplier_name: payload.supplier.name,
        id: payload.id,
        code: payload.code,
        remarks: payload.remarks,
        created_at: payload.created_at,
        updated_at: payload.updated_at,
        order_details: payload.purchaseOrderDetails.map((item) => ({
            item_id: item.item_id,
            item_name: item.item.item_name,
            qty: item.qty,
            outstanding_qty: item.outstanding_qty
        }))
    }
}

export function toPurchaseOrderResponseGetAll(payloads: purchaseOrderPayload[]): PurchaseOrderResponse[] {
    return payloads.map((payload) => ({
        warehouse_name: payload.warehouse.name,
        status: payload.status,
        supplier_name: payload.supplier.name,
        id: payload.id,
        code: payload.code,
        remarks: payload.remarks,
        created_at: payload.created_at,
        updated_at: payload.updated_at,
        order_details: payload.purchaseOrderDetails.map((item) => ({
            item_id: item.item_id,
            item_name: item.item.item_name,
            qty: item.qty,
            outstanding_qty: item.outstanding_qty
        }))
    }))
}

export function toPurchaseOrderResponseMarkPO(payloads: purchaseOrderMarkPOResponse[]): PurchaseOrderResponseMarkPO[] {
    return payloads.map((payload) => ({
        id: payload.id,
        code: payload.code,
    }))
}

export function toReceiveItemResponse(payload: receiveItemPayload): ReceiveItemResponse {
    return {
        id: payload.id,
        code: payload.code,
        purchase_order_code: payload.purchaseOrder.code,
        remarks: payload.remarks,
        receive_date: payload.receive_date,
        receive_name: payload.receive.full_name,
        receive_details: payload.receiveItemDetails.map((item) => ({
            item_name: item.item.item_name,
            receive_qty: item.receive_qty,
            outstanding_qty: item.outstanding_qty,
            order_qty: item.order_qty,
            remarks: item.remarks
        }))

    }
}

export function toReceiveItemResponseGetAll(payloads: receiveItemPayload[]): ReceiveItemResponse[] {
    return payloads.map((payload) => ({
        id: payload.id,
        code: payload.code,
        purchase_order_code: payload.purchaseOrder.code,
        remarks: payload.remarks,
        receive_date: payload.receive_date,
        receive_name: payload.receive.full_name,
        receive_details: payload.receiveItemDetails.map((item) => ({
            item_name: item.item.item_name,
            receive_qty: item.receive_qty,
            outstanding_qty: item.outstanding_qty,
            order_qty: item.order_qty,
            remarks: item.remarks
        }))

    }))
}

export async function generatePurchaseOrderCode(tx: any): Promise<string> {
    const now = dayjs()
    const prefix = `PO-${now.format('YYMM')}`

    const startOfMonth = now.startOf('month').toDate()
    const endOfMonth = now.endOf('month').toDate()

    const latest = await tx.purchase_orders.findFirst({
        where: {
            created_at: {
                gte: startOfMonth,
                lte: endOfMonth
            },
        },
        orderBy: {
            code: 'desc'
        },
        select: {
            code: true
        }
    })

    let num = 0
    if (latest?.code) {
        const lastCode = latest.code

        const lastNumberStr = lastCode.substring(prefix.length, prefix.length + 4)
        num = parseInt(lastNumberStr, 10) || 0
    }

    num++

    const newCode = prefix + num.toString().padStart(4, '0')
    return newCode
}

export async function generateReceiveItemCode(tx: any): Promise<string> {
    const now = dayjs()
    const prefix = `RI-${now.format('YYMM')}`

    const startOfMonth = now.startOf('month').toDate()
    const endOfMonth = now.endOf('month').toDate()

    const latest = await tx.receive_items.findFirst({
        where: {
            created_at: {
                gte: startOfMonth,
                lte: endOfMonth
            },
        },
        orderBy: {
            code: 'desc'
        },
        select: {
            code: true
        }
    })

    let num = 0
    if (latest?.code) {
        const lastCode = latest.code

        const lastNumberStr = lastCode.substring(prefix.length, prefix.length + 4)
        num = parseInt(lastNumberStr, 10) || 0
    }

    num++

    const newCode = prefix + num.toString().padStart(4, '0')
    return newCode
}