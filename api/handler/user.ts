import { Request, Response, NextFunction, response } from "express";
import { UserLogin, UserRegister, UserUpdate } from "../model/user";
import { UserService } from "../service/user";
import { Logger, storeLog } from "../lib/log";
import { generateToken, getDetailToken } from "../middleware/token";

export class UserHandler {
    static async userRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request body into service layer
            const request = req.body as UserRegister
            const result = await UserService.userRegister(request)
            
            // Store log activities to database
            storeLog(result.id, result.id, "CREATE_NEW_USER", "USER")

            // Handling log to return console
            Logger.info(`Success create new user, with id: ${result.id}`, {
                service: 'UserService'
            })

            // Response Result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create user"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async userLogin(req: Request, res: Response, next: NextFunction) {
        try {
            // Parsing body request into UserLogin model
            const request = req.body as UserLogin
            const result = await UserService.userLogin(request)

            // Generate token JWT
            const token = await generateToken(result)

            // Store log activities to database
            storeLog(result.id, result.id, "LOGIN_USER", "USER")

            // Handling log to return console
            Logger.info(`Success login user, with id: ${result.id}`, {
                service: 'UserService'
            })

            // Response result into json
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: 'Success login account'
                },
                data: token
            })
        } catch (e) {
            next(e)
        }
    }

    static async getMe(req: Request, res: Response, next: NextFunction) {
        try {
            // Parsing token result into parameter
            const header = req.headers.authorization as string
            const token = await getDetailToken(header)
            const result = await UserService.getMe(token.uname)

            // Store log activities to database
            storeLog(token.id, token.id, "GET_DATA_USER", "USER")

            // Handling log to return console
            Logger.info(`Success get data user, with id: ${result.id}, causer by: ${token.id}`, {
                service: 'UserService'
            })

            // Response result into json
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail user"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async userUpdate(req: Request, res: Response, next: NextFunction) {
        try {
            // Parsing token and request body into UserUpdate
            const request = req.body as UserUpdate
            const header = req.headers.authorization as string
            const token = await getDetailToken(header)
            const result = await UserService.update(token.id, request)

            // Store log activities into db
            storeLog(token.id, result.id, `Update user: ${JSON.stringify(req.body)}`, "USER")
            
            // Handling log to return console
            Logger.info(`Success update data user, with id: ${result.id}, causer by: ${token.id}`, {
                service: 'UserService'
            })

            // Return result status into json response
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update user"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async userGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling user services
            const result = await UserService.userGetAll()

            // Handling log to return console
            Logger.info(`Success get data all user`, {
                service: 'UserService'
            })

            // Response result into json
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get data all user"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async userUpdateByAdmin(req: Request, res: Response, next: NextFunction) {
        try {
            const request = req.body as UserUpdate
            const header = req.headers.authorization as string
            const token = await getDetailToken(header)
            const targetId = parseInt(req.params.id)
            
            const result = await UserService.updateByAdmin(targetId, request)

            // Store log activities into db
            storeLog(token.id, result.id, `Admin update user: ${JSON.stringify(req.body)}`, "USER")
            
            // Handling log to return console
            Logger.info(`Success admin update data user, with id: ${result.id}, causer by: ${token.id}`, {
                service: 'UserService'
            })

            // Return result status into json response
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update user"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}