import { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { ResponseError } from "../lib/error"
import jwt from "jsonwebtoken"

export const errorMiddleware = async (err: Error, req: Request, res: Response, next: NextFunction) => {
    if ( err instanceof ZodError) {
        res.status(400).json({
            metadata: {
                code: 400,
                msg: "Validation error",
            },
            err: JSON.stringify(err)
        })
    } else if (err instanceof ResponseError) {
        res.status(400).json({
            metadata: {
                code: 400,
                msg: "Invalid request"
            },
            err: err.message
        })
    } else {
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
        return res.status(401).json({
            msg: "Unauthorized Access"
        })
    }

    jwt.verify(header ?? "", process.env.APP_SECRET ?? "", (err) => {
        if (err) {
            return res.status(403).json({
                msg: "Forbidden access"
            })
        }
    })

    next()
}