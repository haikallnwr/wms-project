import bcrypt from "bcryptjs";
import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { toUserResponse, toUserResponseAll, UserLogin, UserRegister, UserResponse, UserUpdate } from "../model/user";
import { RoleUser } from "@prisma/client";

export class UserService {
    /**
     * @name userRegister
     * @description 
     * This function will be store data into table "users". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 
     * @method POST 
     * @param request object request type UserRegister  
     * 
     * @returns UserResponse
     * It will return data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name getMe
     * @description 
     * This function will be store data into table "users" with conditon uname users. How to this function works ?
     * 1. First it will validate token from handler layer and get uname of users
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 
     * @method GET 
     * @param uname object request type string  
     * 
     * @returns UserResponse
     * It will return data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

     /**
     * @name userLogin
     * @description 
     * This function will be get data into table "users". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 4. In handler will be generate token for authorization all service
     * 
     * @method POST 
     * @param request object request type UserLogin   
     * 
     * @returns UserResponse
     * It will return data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name update
     * @description 
     * This function will be update data into table "users" with conditon id users and custom request data. How to this function works ?
     * 1. First it will validate token from handler layer and get id of users and validate type of request 
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 
     * @method PUT 
     * @param id object request type number  
     * @param request object request type UserUpdate 
     * 
     * @returns UserResponse
     * It will return data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name userGetAll
     * @description 
     * This function will be get data into table "users". How to this function works ?
     * 1. First it will validate token from handler, it only admin role can access this service
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 
     * @method GET 
     * @param request object request type UserLogin  
     * 
     * @returns UserResponse[]
     * It will return of array data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
    static async userGetAll(): Promise<UserResponse[]> {
        const response = await prisma.users.findMany()

        if (!response) {
            throw new ResponseError(400, 'User has been not created')
        }

        return toUserResponseAll(response)
    }

    /**
     * @name updateByAdmin
     * @description 
     * This function will be update data into table "users" with conditon id users and custom request data (just administrator can access this service). How to this function works ?
     * 1. First it will validate token from handler layer and get id of users and validate type of request 
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object UserResponse
     * 
     * @method PUT 
     * @param id object request type number  
     * @param request object request type UserUpdate 
     * 
     * @returns UserResponse
     * It will return data user
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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