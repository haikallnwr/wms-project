import { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { ResponseError } from "../lib/error"
import jwt from "jsonwebtoken"
import { Logger } from "../lib/log"

interface resultToken {
  id: number;
  uname: string;
  full_name: string;
  role: string;
}

export const errorMiddleware = async (err: Error, req: Request, res: Response, next: NextFunction) => {
    if ( err instanceof ZodError) {
        // Handling error to return console
        Logger.error(`Validation error: ${JSON.stringify(err.message)}`, {
            service: 'ZodError'
        })

        // return status into json 
        res.status(400).json({
            metadata: {
                code: 400,
                msg: "Validation error",
            },
            err: JSON.stringify(err)
        })
    } else if (err instanceof ResponseError) {
        // Handling error to return console
        Logger.error(`Invalid request: ${JSON.stringify(err.message)}`, {
            service: 'ResponseError'
        })
        
        // return status into json
        res.status(400).json({
            metadata: {
                code: 400,
                msg: "Invalid request"
            },
            err: err.message
        })
    } else {
        // Handling error to return console
        Logger.error(`Invalid request: ${JSON.stringify(err.message)}`, {
            service: 'InternalProblem'
        })
        
        // return status into json
        res.status(500).json({
            metadata: {
                code: 500,
                msg: 'Internal server error'  
            },
            err: err.message
        })
    }
}

export const verifyJsonWebToken = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header) {
        // Handling error to return console
        Logger.error(`Unauthorized Access`, {
            service: 'TokenService'
        })
        
        return res.status(401).json({
            metadata: {
                code: 401,
                msg: 'Unauthorized'  
            },
            err: 'Token invalid'
        })
    }

    jwt.verify(header, process.env.APP_SECRET ?? "", (err, decoded) => {
        if (err) {
            // Handling error to return console
            Logger.error(`Forbidden access, token not verified`, {
                service: 'TokenService'
            })

            return res.status(403).json({
                metadata: {
                    code: 403,
                    msg: 'Forbidden access'  
                },
                err: err.message
            })
        }

        next()
    })
}

export const verifyAdministrator = (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization;

    if (!header) {
        // Handling error to return console
        Logger.error(`Unauthorized Access`, {
            service: 'TokenService'
        })

        return res.status(401).json({
            metadata: {
                code: 401,
                msg: 'Unauthorized'  
            },
            err: 'Token invalid'
        })
    }

    jwt.verify(header, process.env.APP_SECRET ?? "", (err, decoded) => {
        if (err) {
            // Handling error to return console
            Logger.error(`Forbidden access, token not verified`, {
                service: 'TokenService'
            })

            return res.status(403).json({
                metadata: {
                    code: 403,
                    msg: 'Forbidden access'  
                },
                err: err.message
            })
        }

        const user = decoded as resultToken
        (req as any).user = user

        if (user.role !== 'ADMINISTRATOR') {
            // Handling error to return console
            Logger.error(`Forbidden access path: ${req.path}, only administrator`, {
                service: 'TokenService'
            })

            return res.status(403).json({
                metadata: {
                    code: 403,
                    msg: 'Forbidden access'  
                },
                err: 'Only administrator'
            })
        }

        next()
    })
}