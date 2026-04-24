import { Prisma } from "@prisma/client"
import { prisma } from "./prisma"
import { ResponseError } from "./error"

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