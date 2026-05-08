import { Router } from "express"
import { ManagementHandler } from "../handler/management"

export const managementRouter = Router()
managementRouter.post("/warehouse/create", ManagementHandler.warehouseRegister)
managementRouter.get("/warehouse/detail/:id", ManagementHandler.warehouseDetail)
managementRouter.put("/warehouse/update/:id", ManagementHandler.warehouseUpdate)
managementRouter.get("/warehouse/get", ManagementHandler.warehouseGetAll)
managementRouter.post("/supplier/create", ManagementHandler.supplierRegister)
managementRouter.get("/supplier/detail/:id", ManagementHandler.supplierDetail)
managementRouter.put("/supplier/update/:id", ManagementHandler.supplierUpdate)
managementRouter.get("/supplier/get", ManagementHandler.supplierGetAll)