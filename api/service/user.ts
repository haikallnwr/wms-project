import bcrypt from "bcryptjs";
import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { toUserResponse, UserRegister, UserResponse } from "../model/user";
import { RoleUser } from "@prisma/client";

export class UserService {
    static async userRegister(request: UserRegister): Promise<UserResponse> {
        const registerValidate = Validation.validate(UseValidation.USER_REGISTER, request) as UserRegister
        const checkUnameUsed = await prisma.users.count({
            where: {
                uname: registerValidate.uname
            }
        })

        if (checkUnameUsed != 0) {
            throw new ResponseError(400, "Uname already used")
        }

        registerValidate.password = await bcrypt.hash(request.password, 14)
        if (!Object.values(RoleUser).includes(request.role)) {
            throw new ResponseError(404, "Invalid role user")
        }

        const response = await prisma.users.create({
            data: {
                uname: registerValidate.uname,
                full_name: registerValidate.full_name,
                password: registerValidate.password,
                role: registerValidate.role,
                city: registerValidate.city
            }
        })

        return toUserResponse(response)
    }

    static async getMe(uname: string): Promise<UserResponse> {
        const response = await prisma.users.findUnique({
            where: {
                uname: uname
            }
        })

        if (!response) {
            throw new ResponseError(404, "Uname not found")
        }

        return toUserResponse(response)
    }
}