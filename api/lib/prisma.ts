import "dotenv/config"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"
import { PrismaClient } from "@prisma/client"

/**
 * CONST variable for set connection into db layer with PrismaClient
 * MUST be set environtment for service can access DB
 * DATABASE_HOST it must value of host db, like: localhost
 * DATABASE_USER it must value of user to access db, like: root
 * DATABASE_PASSWORD it must value of password to user access db, like: s3cr5t
 * DATABASE_NAME it must value of name database for store data service, like: db_wms
 * 
 * Any connection into DB it will limit in 5 session
 */
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    connectionLimit: 5
})

const prisma = new PrismaClient({ adapter: adapter })
export { prisma } 
