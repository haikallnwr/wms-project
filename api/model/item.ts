import { item_categories, Prisma, ReasonUsed } from "@prisma/client"
import { LogResponse } from "./management"

type itemPayload = Prisma.itemsGetPayload<{
    include: {
        category: true,
        warehouses: {
            include: {
                warehouse: true
            }
        }
    }
}>

type itemUsedPayload = Prisma.log_itemsGetPayload<{
    include: {
        item: true,
        warehouse: true
    }
}>

type itemWarehousePayload = Prisma.item_warehousesGetPayload<{
    include: {
        item: true,
        warehouse: true
    }
}>

export type CategoryItemRegister = {
    category_name: string
    description: string
}

export type CategoryItemUpdate = {
    category_name?: string
    description?: string
}

export type CategoryItemResponse = {
    id: number
    category_name: string
    description: string
    created_at: Date
    updated_at: Date
    isActive: boolean
}

export type ItemRegister = {
    sku: string
    item_name: string
    item_brand: string
    category_id: number
    warehouse_ids: number[]
    uom: string
    begin_stock: number,
}

export type ItemWarehouseResponse = {
    warehouse_name: string
    current_stock: number
}

export type ItemUpdate = {
    sku?: string
    item_name?: string
    item_brand?: string
    category_id?: number
    uom?: string
    warehouse_ids?: number[]
}

export type ItemResponse = {
    id: number
    sku: string
    item_name: string
    item_brand: string
    uom: string
    begin_stock: number
    category_name: string
    isActive: boolean
    created_at: Date
    updated_at: Date
    logs?: LogResponse[]
    warehouses: ItemWarehouseResponse[]
}

export type ItemUsed = {
    item_id: number
    remarks: string
    qty: number
    warehouse_id: number
    reason: ReasonUsed
}

export type ItemUsedResponse = {
    id: number
    item_name: string
    remarks: string
    qty: number
    warehouse_name: string
    reason: ReasonUsed
    created_at: Date
    updated_at: Date
}

export type ItemWarehouseListResponse = {
    id: number
    warehouse_name: string
    item_name: string
    current_stock: number
    item_brand: string
    isActive: boolean
}

export function toItemResponse(item: itemPayload, logs?: LogResponse[]): ItemResponse {
    return {
        id: item.id,
        sku: item.sku,
        item_name: item.item_name,
        item_brand: item.item_brand,
        uom: item.uom,
        begin_stock: item.begin_stock,
        category_name: item.category.category_name,
        isActive: item.isActive as boolean,
        created_at: item.created_at,
        updated_at: item.updated_at,
        logs: logs,
        warehouses: item.warehouses.map((item) => ({
            current_stock: item.current_stock,
            warehouse_name: item.warehouse.name
        }))
    }
}


export function toItemResponseGetAll(items: itemPayload[]): ItemResponse[] {
    return items.map((item) => ({
        id: item.id,
        sku: item.sku,
        item_name: item.item_name,
        item_brand: item.item_brand,
        uom: item.uom,
        begin_stock: item.begin_stock,
        category_name: item.category.category_name,
        isActive: item.isActive as boolean,
        created_at: item.created_at,
        updated_at: item.updated_at,
        warehouses: item.warehouses.map((item) => ({
            current_stock: item.current_stock,
            warehouse_name: item.warehouse.name
        }))
    }))
}

export function toItemUsed(item: itemUsedPayload): ItemUsedResponse {
    return {
        id: item.id,
        item_name: item.item.item_name,
        warehouse_name: item.warehouse.name,
        qty: item.qty,
        reason: item.reason,
        remarks: item.remarks,
        created_at: item.created_at,
        updated_at: item.updated_at
    }
}

export function toItemUsedGetAll(item: itemUsedPayload[]): ItemUsedResponse[] {
    return item.map((item) => ({
        id: item.id,
        item_name: item.item.item_name,
        warehouse_name: item.warehouse.name,
        qty: item.qty,
        reason: item.reason,
        remarks: item.remarks,
        created_at: item.created_at,
        updated_at: item.updated_at
    }))
}

export function toItemCategoryResponse(category: item_categories): CategoryItemResponse {
    return {
        id: category.id,
        category_name: category.category_name,
        description: category.description,
        created_at: category.created_at,
        updated_at: category.updated_at,
        isActive: category.isActive as boolean,
    }
}

export function toItemCategoryResponseAll(categories: item_categories[]): CategoryItemResponse[] {
    return categories.map((category) => ({
        id: category.id,
        category_name: category.category_name,
        description: category.description,
        created_at: category.created_at,
        updated_at: category.updated_at,
        isActive: category.isActive as boolean,
    }))
}

export function toItemWarehouseResponseGetAll(payloads: itemWarehousePayload[]): ItemWarehouseListResponse[] {
    return payloads.map((payload) => ({
        item_name: payload.item.item_name,
        id: payload.item_id,
        item_brand: payload.item.item_brand,
        current_stock: payload.current_stock,
        isActive: payload.item.isActive as boolean,
        warehouse_name: payload.warehouse.name,
    }))
}