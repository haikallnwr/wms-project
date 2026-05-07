import { Router } from "express"
import { ItemHandler } from "../handler/item"

export const itemRouter = Router()
itemRouter.post("/create", ItemHandler.itemRegister)
itemRouter.get("/find/:id", ItemHandler.itemGetDetail)
itemRouter.get("/get", ItemHandler.itemGetAll)
itemRouter.get("/warehouse/:id", ItemHandler.itemGetByWarehouse)
itemRouter.delete("/deactive/:id", ItemHandler.itemDeactive)
itemRouter.put("/update/:id", ItemHandler.itemUpdate)
itemRouter.post("/used", ItemHandler.itemUsed)
itemRouter.get("/used/all", ItemHandler.itemUsedGetAll)
itemRouter.post("/category/create", ItemHandler.itemCategoryRegister)
itemRouter.get("/category/get", ItemHandler.itemCategoryGetAll)
itemRouter.get("/category/find/:id", ItemHandler.itemCategoryGetDetail)
itemRouter.delete("/category/deactive/:id", ItemHandler.itemCategoryDeactive)
itemRouter.put("/category/update/:id", ItemHandler.itemCategoryUpdate)