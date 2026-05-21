import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { ReceiveItemRequest } from "../model/order";
import { ReceiveService } from "../service/receive";
import { Logger, storeLog } from "../lib/log";

export class ReceiveHandler {
    static async receiveItemRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ReceiveItemRequest
            const result = await ReceiveService.receiveItemRegister(request, token.id)

            // storing into log db
            storeLog(token.id, result.id, `Create new Recieve Item with code: ${result.code}`, "RECEIVE_ITEM")

            // Handling log to return console
            Logger.info(`Create new Receive Item with code: ${result.code}, causer by: ${token.id}, and request: ${JSON.stringify(req.body)}`, {
                service: 'ReceiveItemService'
            })

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create receive item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async receiveItemGetDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)
            
            // Handling into service layer
            const result = await ReceiveService.receiveItemGetDetail(id)

            // Handling log to return console
            Logger.info(`Success get Receive Item with code: ${result.code}`, {
                service: 'ReceiveItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: `Success get Receive Item`
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async receiveItemGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling into service layer
            const page = Number(req.query.page as string) || 1
            const perPage = Number(req.query.per_page as string) || 10
            const query = req.query.search as string


            const result = await ReceiveService.receiveItemGetAll(page, perPage, query)

            // Handling log to return console
            Logger.info(`Success get all Receive Item`, {
                service: 'ReceiveItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: `Success get all Receive Item`
                },
                pagination: result.pagination,
                data: result.receives
            })
        } catch (e) {
            next(e)
        }
    }
}