import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { ReportPurchaseOrderQuery, ReportReceiveItemQuery } from "../model/report";
import { ReportService } from "../service/report";
import { Logger } from "../lib/log";

export class ReportHandler {
    static async reportPurchaseOrderDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReportPurchaseOrderQuery
            const result = await ReportService.reportPurchaseOrderDetail(request)

            // Handling log to return console
            Logger.info(`Success get reporting detail PO, causer by: ${token.id} and request: ${JSON.stringify(req.body)}`, {
                service: 'ReportPurchaseOrderService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Data Detail PO"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async reportPurchaseOrderSummaryStatus(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReportPurchaseOrderQuery
            const result = await ReportService.reportPurchaseOrderSummaryStatus(request)

            // Handling log to return console
            Logger.info(`Success get summary PO by status, causer by: ${token.id} and request: ${JSON.stringify(req.body)}` , {
                service: 'ReportPurchaseOrderService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get summary PO by status"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async reportPurchaseOrderSummaryWarehouse(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReportPurchaseOrderQuery
            const result = await ReportService.reportPurchaseOrderSummaryWarehouse(request)

            // Handling log to return console
            Logger.info(`Success get summary PO by Warehouse, causer by: ${token.id} and request: ${JSON.stringify(req.body)}` , {
                service: 'ReportPurchaseOrderService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get summary PO by Warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async reportPurchaseOrderSummaryItem(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReportPurchaseOrderQuery
            const result = await ReportService.reportPurchaseOrderSummaryItem(request)

            // Handling log to return console
            Logger.info(`Success get summary PO by Item, causer by: ${token.id} and request: ${JSON.stringify(req.body)}` , {
                service: 'ReportPurchaseOrderService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get summary PO by Item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async reportReceiveItem(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReportReceiveItemQuery
            const result = await ReportService.reportReceiveItem(request)

            // Handling log to return console
            Logger.info(`Success get reporting receive item, causer by: ${token.id} and request: ${JSON.stringify(req.body)}`, {
                service: 'ReportReceiveItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Data Receive Item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}