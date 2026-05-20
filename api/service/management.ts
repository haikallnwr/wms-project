import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { WarehouseRegister, WarehouseResponse, LogResponse, toWarehouseResponse, WarehouseUpdate, SupplierRegister, SupplierResponse, toSupplierResponse, SupplierUpdate, toSupplierResponseAll, toWarehouseResponseAll } from "../model/management";

export class ManagementService {
    static async warehouseRegister(request: WarehouseRegister): Promise<WarehouseResponse> {
        const warehouseValidate = Validation.validate(UseValidation.WAREHOUSE_REGISTER, request) as WarehouseRegister
        const result = await prisma.warehouses.create({
            data: {
                address: warehouseValidate.address,
                name: warehouseValidate.name,
                description: warehouseValidate.description,
                postal_code: warehouseValidate.postal_code,
                city: warehouseValidate.city
            }
        })

        return {
            id: result.id,
            name: result.name,
            description: result.description,
            address: result.address,
            postal_code: result.postal_code,
            city: result.city
        }
    }

    static async warehouseDetail(id: number): Promise<WarehouseResponse> {
        const responseWarehouse = await prisma.warehouses.findUnique({
            where: {
                id: id
            }
        })

        if (!responseWarehouse) {
            throw new ResponseError(400, "Warehouse not found")
        }

        const logWarehouse = await prisma.$queryRaw<LogResponse[]>`
            SELECT 
                la.reason as clause, 
                la.created_at as time, 
                u.full_name as user_name 
            FROM log_activities la 
            LEFT JOIN users u ON la.user_id = u.id 
            WHERE subject_id = ${id} AND module = 'WAREHOUSE'
        `

        return toWarehouseResponse(responseWarehouse, logWarehouse)
    }

    static async warehouseUpdate(id: number, request: WarehouseUpdate): Promise<WarehouseResponse> {
        const warehouseValidate = Validation.validate(UseValidation.WAREHOUSE_UPDATE, request) as WarehouseUpdate
        const result = await prisma.warehouses.update({
            where: {
                id: id
            },
            data: {
                address: warehouseValidate?.address,
                name: warehouseValidate?.name,
                description: warehouseValidate?.description,
                postal_code: warehouseValidate?.postal_code,
                city: warehouseValidate?.city
            }
        })

        return {
            id: result.id,
            name: result.name,
            description: result.description,
            address: result.address,
            postal_code: result.postal_code,
            city: result.city
        }
    }

    static async warehouseGetAll(): Promise<WarehouseResponse[]> {
        const responseWarehouse = await prisma.warehouses.findMany({
            orderBy: {
                created_at: 'asc'
            }
        })

        if (!responseWarehouse) {
            throw new ResponseError(400, "Warehouse has not been created")
        }

        return toWarehouseResponseAll(responseWarehouse)
    }

    static async supplierRegister(request: SupplierRegister): Promise<SupplierResponse> {
        const supplierValidate = Validation.validate(UseValidation.SUPPLIER_REGISTER, request) as SupplierRegister
        const result = await prisma.suppliers.create({
            data: {
                address: supplierValidate.address,
                name: supplierValidate.name,
                postal_code: supplierValidate.postal_code,
                city: supplierValidate.city
            }
        })

        return {
            id: result.id,
            name: result.name,
            address: result.address,
            postal_code: result.postal_code,
            city: result.city
        }
    }

    static async supplierDetail(id: number): Promise<SupplierResponse> {
        const responseSupplier = await prisma.suppliers.findUnique({
            where: {
                id: id
            }
        })

        if (!responseSupplier) {
            throw new ResponseError(400, "Supplier not found")
        }

        const logWarehouse = await prisma.$queryRaw<LogResponse[]>`
            SELECT 
                la.reason as clause, 
                la.created_at as time, 
                u.full_name as user_name 
            FROM log_activities la 
            LEFT JOIN users u ON la.user_id = u.id 
            WHERE subject_id = ${id} AND module = 'SUPPLIER'
        `

        return toSupplierResponse(responseSupplier, logWarehouse)
    }

    static async supplierUpdate(id: number, request: SupplierUpdate): Promise<SupplierResponse> {
        const supplierValidate = Validation.validate(UseValidation.SUPPLIER_UPDATE, request) as SupplierUpdate
        const result = await prisma.suppliers.update({
            where: {
                id: id
            },
            data: {
                address: supplierValidate?.address,
                name: supplierValidate?.name,
                postal_code: supplierValidate?.postal_code,
                city: supplierValidate?.city
            }
        })

        return {
            id: result.id,
            name: result.name,
            address: result.address,
            postal_code: result.postal_code,
            city: result.city
        }
    }

    static async supplierGetAll(): Promise<SupplierResponse[]> {
        const responseSupplier = await prisma.suppliers.findMany({
            orderBy: {
                created_at: 'asc'
            }
        })

        if (!responseSupplier) {
            throw new ResponseError(400, "Supplier has not been created")
        }

        return toSupplierResponseAll(responseSupplier)
    }
}