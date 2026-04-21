import { RoleUser, users } from "@prisma/client"


export type UserRegister = {
    uname: string
    full_name: string
    password: string
    role: RoleUser
    city: string
}

export type UserUpdate = {
    email?: string
    password?: string
    role?: RoleUser
    city?: string
}

export type UserLogin = {
    uname: string
    password: string
}

export type UserResponse = {
    id: number
    uname: string
    full_name: string
    role: RoleUser
    isActive: boolean
}

export function toUserResponse(request: users): UserResponse {
    return {
        id: request.id,
        uname: request.uname,
        full_name: request.full_name,
        role: request.role,
        isActive: request.isActive as boolean
    }
}

export function toUserResponseAll(request: users[]): UserResponse[] {
    return request.map((user) => ({
        id: user.id,
        uname: user.uname,
        full_name: user.full_name,
        role: user.role,
        isActive: user.isActive as boolean
    }))
}