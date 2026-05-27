import { Prisma } from "@prisma/client"
import { prisma } from "./prisma"
import { ResponseError } from "./error"
import { createLogger, transports, format } from "winston"
import { NextFunction, Request, Response } from "express"

/**
 * This function will store data into table log_activities
 * It will be call on another function of services in this app
 * 
 * @param uid it just to store user id while action services 
 * @param sid aka subject_id, it will save id services (data accessed)
 * @param reason is purpose or description about accessed service
 * @param module simply like what user access the service, like 'LOGISTIK', 'ITEM', 'REGISTER_USER', etc
 */

export const storeLog = async(uid: number, sid: number, reason: string, module: string) => {
    try {
        await prisma.log_activities.create({
            data: {
                user_id: uid,
                subject_id: sid,
                module: module,
                reason: reason
            }
        })
    } catch (e) {
        if ( e instanceof Prisma.PrismaClientKnownRequestError) {
            throw new ResponseError(400, e.message)
        }

        throw new ResponseError(500, "Internal Server Error")
    }
}

export const Logger = createLogger({
    transports: [
        new transports.Console(),
        new transports.File({
            filename: 'logs/api-error.log',
        }),
    ],
    format: format.combine(
        format.timestamp(),
        format.printf(({timestamp, level, message, service}) => {
            return `[${timestamp}] ${service} ${level}: ${message}`
        })
    ),
    defaultMeta: {
        service: 'REQUEST'
    },
})

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const start = Date.now()

    res.on("finish", () => {
        const duration = Date.now() - start

        Logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`)
    })

    next()
}