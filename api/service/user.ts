import bcrypt from "bcryptjs";
import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { toUserResponse, toUserResponseAll, UserLogin, UserRegister, UserResponse, UserUpdate } from "../model/user";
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

    static async userLogin(request: UserLogin): Promise<UserResponse> {
        const loginValidate = Validation.validate(UseValidation.USER_LOGIN, request) as UserLogin
        const response = await prisma.users.findUnique({
            where: {
                uname: loginValidate.uname
            }
        })

        if (!response) {
            throw new ResponseError(404, "Uname not found")
        }

        const checkHashPassword = await bcrypt.compare(loginValidate.password, response.password)
        if (!checkHashPassword) {
            throw new ResponseError(404, "Password Not Matched")
        }

        return toUserResponse(response)
    }

    static async update(id: number, request: UserUpdate): Promise<UserResponse> {
        const updateValidate = Validation.validate(UseValidation.USER_UPDATE, request) as UserUpdate
        const response = await prisma.users.update({
            where: {
                id:id
            },
            data: {
                city: updateValidate.city,
                role: updateValidate.role,
                uname: updateValidate.uname
            }
        })

        if (!response) {
            throw new ResponseError(400, "Invalid Request")
        }

        return toUserResponse(response)
    }

    static async userGetAll(): Promise<UserResponse[]> {
        const response = await prisma.users.findMany()

        if (!response) {
            throw new ResponseError(400, 'User has been not created')
        }

        return toUserResponseAll(response)
    }

    static async updateByAdmin(id: number, request: UserUpdate): Promise<UserResponse> {
        const updateValidate = Validation.validate(UseValidation.USER_UPDATE, request) as UserUpdate
        
        const dataToUpdate: any = {
            city: updateValidate.city,
            role: updateValidate.role,
            uname: updateValidate.uname,
            full_name: updateValidate.full_name,
            isActive: updateValidate.isActive
        }

        if (updateValidate.password) {
            dataToUpdate.password = await bcrypt.hash(updateValidate.password, 14)
        }

        const response = await prisma.users.update({
            where: {
                id: id
            },
            data: dataToUpdate
        })

        if (!response) {
            throw new ResponseError(400, "Invalid Request")
        }

        return toUserResponse(response)
    }
}