import { Router } from "express"
import { UserHandler } from "../handler/user"
import { verifyAdministrator, verifyJsonWebToken } from "../middleware/error"

export const userRouter = Router()
userRouter.post("/register", UserHandler.userRegister)
userRouter.post("/login", UserHandler.userLogin)
userRouter.get("/me", verifyJsonWebToken, UserHandler.getMe)
userRouter.put("/update", verifyJsonWebToken, UserHandler.userUpdate)
userRouter.put("/update/:id", verifyAdministrator, UserHandler.userUpdateByAdmin)
userRouter.get("/get", verifyAdministrator, UserHandler.userGetAll)