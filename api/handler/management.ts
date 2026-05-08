import { NextFunction, Request, Response } from "express";
import { SupplierRegister, SupplierUpdate, WarehouseRegister, WarehouseUpdate } from "../model/management";
import { ManagementService } from "../service/management";
import { Logger, storeLog } from "../lib/log";
import { getDetailToken } from "../middleware/token";

export class ManagementHandler {
    static async warehouseRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling request body into service layer
            const request = req.body as WarehouseRegister
            const result = await ManagementService.warehouseRegister(request)

            // Store log activities to database
            storeLog(token.id, result.id, `Create New Warehouse: ${request.name}`, "WAREHOUSE")

            // Handling log to return console
            Logger.info(`Success create warehouse, with id: ${result.id}, causer by: ${token.id}, request: ${JSON.stringify(request)}`, {
                service: 'WarehouseService'
            })

            // Response Result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async warehouseDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request parameter into service layer
            const result = await ManagementService.warehouseDetail(id)

            // Handling log to return console
            Logger.info(`Success get detail warehouse, with id: ${result.id}`, {
                service: 'WarehouseService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async warehouseUpdate(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling request body into service layer
            const request = req.body as WarehouseUpdate
            const result = await ManagementService.warehouseUpdate(id, request)

            // Store log activities to database
            storeLog(token.id, result.id, `Update Warehouse at field: ${JSON.stringify(request)}`, "WAREHOUSE")

            // Handling log to return console
            Logger.info(`Success update warehouse, with id: ${result.id}, causer by: ${token.id}, request: ${JSON.stringify(request)}`, {
                service: 'WarehouseService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async warehouseGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request body into service layer
            const result = await ManagementService.warehouseGetAll()

            // Handling log to return console
            Logger.info(`Success get all warehouse`, {
                service: 'SupplierService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async supplierRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling request body into service layer
            const request = req.body as SupplierRegister
            const result = await ManagementService.supplierRegister(request)

            // Store log activities to database
            storeLog(token.id, result.id, `Create New Supplier: ${request.name}`, "SUPPLIER")

            // Handling log to return console
            Logger.info(`Success create supplier, with id: ${result.id}, causer by: ${token.id}, request: ${JSON.stringify(request)}`, {
                service: 'SupplierService'
            })

            // Response Result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create supplier"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async supplierDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request body into service layer
            const result = await ManagementService.supplierDetail(id)

            // Handling log to return console
            Logger.info(`Success get detail supplier, with id: ${result.id}`, {
                service: 'SupplierService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail supplier"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async supplierUpdate(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling request body into service layer
            const request = req.body as SupplierUpdate
            const result = await ManagementService.supplierUpdate(id, request)

            // Store log activities to database
            storeLog(token.id, result.id, `Update Supplier at field: ${JSON.stringify(request)}`, "SUPPLIER")

            // Handling log to return console
            Logger.info(`Success update supplier, with id: ${result.id}, causer by: ${token.id}, request: ${JSON.stringify(request)}`, {
                service: 'SupplierService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update supplier"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async supplierGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request body into service layer
            const result = await ManagementService.supplierGetAll()

            // Handling log to return console
            Logger.info(`Success get all supplier`, {
                service: 'SupplierService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all supplier"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}