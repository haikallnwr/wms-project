import { Router } from "express"
import { ReportHandler } from "../handler/report"

export const reportRouter = Router()
reportRouter.post("/purchase_order/detail", ReportHandler.reportPurchaseOrderDetail)
reportRouter.post("/purchase_order/summary/status", ReportHandler.reportPurchaseOrderSummaryStatus)
reportRouter.post("/purchase_order/summary/warehouse", ReportHandler.reportPurchaseOrderSummaryWarehouse)
reportRouter.post("/purchase_order/summary/item", ReportHandler.reportPurchaseOrderSummaryItem)
reportRouter.post("/receive_item/detail", ReportHandler.reportReceiveItem)