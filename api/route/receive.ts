import { Router } from "express"
import { ReceiveHandler } from "../handler/receive"

export const receiveItemRouter = Router()
receiveItemRouter.post("/create", ReceiveHandler.receiveItemRegister)
receiveItemRouter.get("/find/:id", ReceiveHandler.receiveItemGetDetail)
receiveItemRouter.get("/get", ReceiveHandler.receiveItemGetAll)