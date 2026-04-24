import "dotenv/config"
import express from "express"
import cors from "cors"
import { userRouter } from "./route/user"
import { errorMiddleware } from "./middleware/error"

const web = express()
web.use(cors())
web.use(express.json())
web.use(errorMiddleware)

web.use("/api/users", userRouter)

const PORT: number = parseInt(process.env.APP_PORT as string, 10)
web.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`)
})