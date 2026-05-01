import { prisma } from "@/api/lib/prisma"
import bcrypt from "bcryptjs"

async function main() {
    const hashPassword = await bcrypt.hash(process.env.APP_PASSWORD as string, 14)
    const administrator = await prisma.users.upsert({
        where: {
            uname: process.env.APP_UNAME
        },
        update: {},
        create: {
            uname: process.env.APP_UNAME as string,
            full_name: "ADMINISTRATOR PT. GUNJAYA DUA BERSAUDARA",
            password: hashPassword,
            role: 'ADMINISTRATOR',
            city: "BEKASI"
        }
    })

    console.log(`Success seed data administrator at: ${administrator.created_at}`)
}

main()
    .then(async() => {
        await prisma.$disconnect()
    })
    .catch(async(e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })