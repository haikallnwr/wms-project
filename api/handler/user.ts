import { Request, Response, NextFunction, response } from "express";
import { UserLogin, UserRegister, UserUpdate } from "../model/user";
import { UserService } from "../service/user";
import { storeLog } from "../lib/log";
import { generateToken, getDetailToken } from "../middleware/token";

export class UserHandler {
    static async userRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request body into service layer
            const request = req.body as UserRegister
            const result = await UserService.userRegister(request)
            
            // Store log activities to database
            storeLog(result.id, result.id, "CREATE_NEW_USER", "USER")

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