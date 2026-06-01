import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { DashboardService } from "../service/dashboard";
import { Logger } from "../lib/log";
import { UsedItemTrendQuery } from "../model/dashboard";

export class DashboardHandler {
    static async getItemSummary(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getItemSummary();

            Logger.info(`Success get item summary for dashboard, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Item Summary"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }

    static async getUsedItemTrend(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const request: UsedItemTrendQuery = {
                reason: req.query.reason as string | undefined
            };

            const result = await DashboardService.getUsedItemTrend(request);

            Logger.info(`Success get used item trend, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Used Item Trend"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }

    static async getUsedItemReasonSummary(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getUsedItemReasonSummary();

            Logger.info(`Success get used item reason summary, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Used Item Reason Summary"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }

    static async getPOTrend(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getPOTrend();

            Logger.info(`Success get PO trend, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get PO Trend"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }
    static async getOverallSummary(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getOverallSummary();

            Logger.info(`Success get overall summary, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Overall Summary"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }

    static async getRecentActivity(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getRecentActivity();

            Logger.info(`Success get recent activity, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Recent Activity"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }

    static async getItemInOutQuantity(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getItemInOutQuantity();

            Logger.info(`Success get item in out quantity, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get Item In Out Quantity"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }   

    static async getPOStatusSummary(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            const token = await getDetailToken(header as string);

            const result = await DashboardService.getPOStatusSummary();

            Logger.info(`Success get PO status summary, causer by: ${token.id}`, {
                service: 'DashboardService'
            });

            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success Get PO Status Summary"
                },
                data: result
            });
        } catch (e) {
            next(e)
        }
    }
}
