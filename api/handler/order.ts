import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { PurchaseOrderRequest } from "../model/order";
import { OrderService } from "../service/order";
import { Logger, storeLog } from "../lib/log";

export class OrderHandler {
    static async purchaseOrderRequest(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as PurchaseOrderRequest
            const result = await OrderService.purchaseOrderRequest(request)

            // storing into log db
            storeLog(token.id, result.id, `Create new PO with code: ${result.code}`, "PURCHASE_ORDER")

            // Handling log to return console
            Logger.info(`Create new PO with code: ${result.code}, causer by: ${token.id}`, {
                service: 'PurchaseOrderService'
            })

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create purchase order"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async purchaseOrderGetDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request parameter into service layer
            const result = await OrderService.purchaseOrderGetDetail(id)

            // Handling log to return console
            Logger.info(`Success get detail PO, with code: ${result.code}`, {
                service: 'PurchaseOrderService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail purchase order"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async purchaseOrderGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request parameter into service layer
            const page = Number(req.query.page as string) || 1
            const perPage = Number(req.query.per_page as string) || 10
            const query = req.query.search as string


            const result = await OrderService.purchaseOrderGetAll(page, perPage, query)

            // Handling log to return console
            Logger.info(`Success get all PO`, {
                service: 'PurchaseOrderService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all purchase order"
                },
                pagination: result.pagination,
                data: result.orders,
            })
        } catch (e) {
            next(e)
        }
    }

    static async purchaseOrderGetStatusProcessAndPartial(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request parameter into service layer
            const result = await OrderService.purchaseOrderGetStatusProcessAndPartial()

            // Handling log to return console
            Logger.info(`Success get all PO Status Process and Partial`, {
                service: 'PurchaseOrderService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all PO Status Process and Partial"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async purchaseOrderMarkAsClosed(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)
            
            // Handling request parameter into service layer
            const result = await OrderService.purchaseOrderMarkAsClosed(id)

            // storing into log db
            storeLog(token.id, result.id, `Success mark PO to status Closed, with code: ${result.code}`, "PURCHASE_ORDER")

            // Handling log to return console
            Logger.info(`Success mark PO to status Closed, with code: ${result.code}`, {
                service: 'PurchaseOrderService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success mark PO as status closed"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async purchaseOrderMarkAsProcessed(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)
            
            // Handling request parameter into service layer
            const result = await OrderService.purchaseOrderMarkAsProcessed(id)

            // storing into log db
            storeLog(token.id, result.id, `Success mark PO to status Processed, with code: ${result.code}`, "PURCHASE_ORDER")

            // Handling log to return console
            Logger.info(`Success mark PO to status Processed, with code: ${result.code}`, {
                service: 'PurchaseOrderService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success mark PO as status processed"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}