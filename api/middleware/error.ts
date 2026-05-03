import { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { ResponseError } from "../lib/error"
import jwt from "jsonwebtoken"
import { Logger } from "../lib/log"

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

export const verifyJsonWebToken = async (req: Request, res: Response, next: NextFunction) => {
    const header = req.headers.authorization
    if (header === null) {
        // Handling error to return console
        Logger.error(`Header Token is Null`, {
            service: 'VerifyToken'
        })
        
        // return status into json
        return res.status(401).json({
            msg: "Unauthorized Access"
        })
    }

    jwt.verify(header ?? "", process.env.APP_SECRET ?? "", (err) => {
        if (err) {
            // Handling error to return console
            Logger.error(`Secret or header is invalid: ${err.message}`, {
                service: 'VerifyToken'
            })
            
            // return status into json
            return res.status(403).json({
                msg: "Forbidden access"
            })
        }
    })

    next()
}