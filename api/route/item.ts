import { Router } from "express"
import { ItemHandler } from "../handler/item"

export const itemRouter = Router()
itemRouter.post("/create", ItemHandler.itemRegister)
itemRouter.get("/find/:id", ItemHandler.itemGetDetail)
itemRouter.get("/get", ItemHandler.itemGetAll)
itemRouter.delete("/deactive/:id", ItemHandler.itemDeactive)
itemRouter.post("/used", ItemHandler.itemUsed)
itemRouter.get("/used/all", ItemHandler.itemUsedGetAll)