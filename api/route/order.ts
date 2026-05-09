import { Router } from "express"
import { OrderHandler } from "../handler/order"

export const purchaseOrderRouter = Router()
purchaseOrderRouter.post("/create", OrderHandler.purchaseOrderRequest)
purchaseOrderRouter.get("/find/:id", OrderHandler.purchaseOrderGetDetail)
purchaseOrderRouter.get("/get", OrderHandler.purchaseOrderGetAll)
purchaseOrderRouter.get("/mark/po", OrderHandler.purchaseOrderGetStatusProcessAndPartial)
purchaseOrderRouter.put("/mark/closed/:id", OrderHandler.purchaseOrderMarkAsClosed)
purchaseOrderRouter.put("/mark/processed/:id", OrderHandler.purchaseOrderMarkAsProcessed)