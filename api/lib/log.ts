import { Prisma } from "@prisma/client"
import { prisma } from "./prisma"
import { ResponseError } from "./error"
import { createLogger, transports, format } from "winston"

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
        new transports.Http(),
        new transports.File({
            filename: 'logs/api-error.log',
            level: 'error'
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
    }
})