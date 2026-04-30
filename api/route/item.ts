import { Router } from "express"
import { ItemHandler } from "../handler/item"

export const itemRouter = Router()
itemRouter.post("/create", ItemHandler.itemRegister)
itemRouter.get("/find/:id", ItemHandler.itemGetDetail)