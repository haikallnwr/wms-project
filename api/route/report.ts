import { Router } from "express"
import { ReportHandler } from "../handler/report"

export const reportRouter = Router()
reportRouter.get("/purchase_order/detail", ReportHandler.reportPurchaseOrderDetail)
reportRouter.get("/purchase_order/summary/status", ReportHandler.reportPurchaseOrderSummaryStatus)
reportRouter.get("/purchase_order/summary/warehouse", ReportHandler.reportPurchaseOrderSummaryWarehouse)
reportRouter.get("/purchase_order/summary/item", ReportHandler.reportPurchaseOrderSummaryItem)
reportRouter.get("/receive_items/detail", ReportHandler.reportReceiveItem)