import { Prisma, suppliers, warehouses } from "@prisma/client"

export type LogResponse = {
    user_name: string
    clause: string
    time: Date
}

export type WarehouseRegister = {
    name: string
    description: string
    city: string
    postal_code: string
    address: string
}

export type WarehouseUpdate = {
    name?: string
    description?: string
    city?: string
    postal_code?: string
    address?: string
}

export type SupplierRegister = {
    name: string
    city: string
    postal_code: string
    address: string
}

export type SupplierUpdate = {
    name?: string
    city?: string
    postal_code?: string
    address?: string
}

export type WarehouseResponse = {
    id: number
    name: string
    description: string
    city: string
    postal_code: string
    address: string
    logs?: LogResponse[]
}

export type SupplierResponse = {
    id: number
    name: string
    city: string
    postal_code: string
    address: string
    logs?: LogResponse[]
}

export function toWarehouseResponse(warehouse: warehouses, logs: LogResponse[]): WarehouseResponse {
    return {
        id: warehouse.id,
        name: warehouse.name,
        description: warehouse.description,
        city: warehouse.city,
        postal_code: warehouse.postal_code,
        address: warehouse.address,
        logs: logs
    }
}

export function toWarehouseResponseAll(warehouses: warehouses[]): WarehouseResponse[] {
    return warehouses.map((warehouse) => ({
        id: warehouse.id,
        name: warehouse.name,
        description: warehouse.description,
        city: warehouse.city,
        postal_code: warehouse.postal_code,
        address: warehouse.address,
    }))
}

export function toSupplierResponse(supplier: suppliers, logs: LogResponse[]): SupplierResponse {
    return {
        id: supplier.id,
        name: supplier.name,
        city: supplier.city,
        postal_code: supplier.postal_code,
        address: supplier.address,
        logs: logs
    }
}

export function toSupplierResponseAll(suppliers: suppliers[]): SupplierResponse[] {
    return suppliers.map((supplier) => ({
        id: supplier.id,
        name: supplier.name,
        city: supplier.city,
        postal_code: supplier.postal_code,
        address: supplier.address,
    }))
}