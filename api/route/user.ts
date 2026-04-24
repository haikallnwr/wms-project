import { Router } from "express"
import { UserHandler } from "../handler/user"
import { verifyJsonWebToken } from "../middleware/error"

export const userRouter = Router()
userRouter.post("/register", UserHandler.userRegister)
userRouter.post("/login", UserHandler.userLogin)
userRouter.get("/me", verifyJsonWebToken, UserHandler.getMe)
userRouter.put("/update/:id", verifyJsonWebToken, UserHandler.userUpdate)