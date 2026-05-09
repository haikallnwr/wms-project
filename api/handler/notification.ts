import { NextFunction, Request, Response } from "express";
import { NotificationService } from "../service/notification";
import { Logger } from "../lib/log";

export class NotificationHandler {
    static async dssRestockPriorityItem(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request parameter into service layer
            const result = await NotificationService.dssRestockPriorityItem()

            // Handling log to return console
            Logger.info(`Success get dashboard of dss restock item`, {
                service: 'NotificationService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get dss restock item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}