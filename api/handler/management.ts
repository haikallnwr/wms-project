import { NextFunction, Request, Response } from "express";
import { SupplierRegister, SupplierUpdate, WarehouseRegister, WarehouseUpdate } from "../model/management";
import { ManagementService } from "../service/management";
import { storeLog } from "../lib/log";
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
            storeLog(token.id, result.id, `Update Warehouse: ${request.name} at field: ${JSON.stringify(request)}`, "WAREHOUSE")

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
            storeLog(token.id, result.id, `Update Supplier: ${request.name} at field: ${JSON.stringify(request)}`, "SUPPLIER")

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
}