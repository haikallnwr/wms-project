import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { WarehouseRegister, WarehouseResponse, LogResponse, toWarehouseResponse, WarehouseUpdate, SupplierRegister, SupplierResponse, toSupplierResponse, SupplierUpdate, toSupplierResponseAll, toWarehouseResponseAll } from "../model/management";

export class ManagementService {
    /**
     * @name warehouseRegister
     * @description 
     * This function will be store data into table "warehouses". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object WarehouseResponse
     * 
     * @method POST 
     * @param request object request type WarehouseRegister  
     * 
     * @returns WarehouseResponse
     * It will return data warehouse
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name warehouseDetail
     * @description 
     * This function will be get data from "warehouses" with condition id item. How to this function works ?
     * 1. First it will findUnique with id item from parameter handler (it will return bad request is data null)
     * 2. After success, it will response with object WarehouseResponse
     * 
     * @method GET 
     * @param id object request type number get from handler layer
     * 
     * @returns WarehouseResponse
     * It will return data warehouse
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name warehouseUpdate
     * @description 
     * This function will be update data into table "warehouses" with condition id item and custom data updated. How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value, overall in update it optional all field, might be validate type only)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request) with custom condition (id item)
     * 3. After success update, it will response with object WarehouseRespons
     *
     * @method PUT 
     * @param id parameter from handler layer for condition db layer
     * @param request object request type WarehouseUpdate  
     * 
     * @returns WarehouseRespons
     * It will return data warehouse
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name warehouseDetail
     * @description 
     * This function will be get data from "warehouses" with condition id item. How to this function works ?
     * 1. After success, it will response with array of object WarehouseResponse
     * 
     * @method GET 
     * 
     * @returns WarehouseResponse[]
     * It will return data warehouse
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

     /**
     * @name supplierRegister
     * @description 
     * This function will be store data into table "suppliers". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object SupplierResponse
     * 
     * @method POST 
     * @param request object request type SupplierRegister  
     * 
     * @returns SupplierResponse
     * It will return data supplier
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name supplierDetail
     * @description 
     * This function will be get data from "suppliers" with condition id item. How to this function works ?
     * 1. First it will findUnique with id item from parameter handler (it will return bad request is data null)
     * 2. After success, it will response with object SupplierResponse
     * 
     * @method GET 
     * @param id object request type number get from handler layer
     * 
     * @returns SupplierResponse
     * It will return data supplier
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name supplierUpdate
     * @description 
      * This function will be update data into table "suppliers" with condition id item and custom data updated. How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value, overall in update it optional all field, might be validate type only)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request) with custom condition (id item)
     * 3. After success update, it will response with object SupplierResponse
     *
     * @method PUT 
     * @param id parameter from handler layer for condition db layer
     * @param request object request type SupplierUpdate   
     * 
     * @returns SupplierResponse
     * It will return data supplier
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name supplierGetAll
     * @description 
     * This function will be get data from "suppliers" with condition id item. How to this function works ?
     * 1. After success, it will response with array of object SupplierResponse
     * 
     * @method GET 
     * 
     * @returns SupplierResponse[]
     * It will return data of array suppliers
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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