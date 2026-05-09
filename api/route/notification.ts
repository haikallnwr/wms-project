import { Router } from "express"
import { NotificationHandler } from "../handler/notification"

export const notificationRouter = Router()
notificationRouter.get("/dss_restock", NotificationHandler.dssRestockPriorityItem)