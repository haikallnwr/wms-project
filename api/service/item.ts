import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { ItemRegister, ItemResponse, toItemResponse, toItemResponseGetAll } from "../model/item";
import { LogResponse } from "../model/management";

export class ItemService {
    static async itemRegister(request: ItemRegister): Promise<ItemResponse> {
        const itemValidate = Validation.validate(UseValidation.ITEM_REGISTER, request) as ItemRegister
        const result = await prisma.items.create({
            data: {
                sku: itemValidate.sku,
                begin_stock: itemValidate.begin_stock,
                current_stock: itemValidate.begin_stock,
                category_id: itemValidate.category_id,
                item_brand: itemValidate.item_brand,
                item_name: itemValidate.item_name,
                uom: itemValidate.uom
            },
            include: {
                category: true
            }
        })

        return toItemResponse(result)
    }

    static async itemGetDetail(id: number): Promise<ItemResponse> {
        const result = await prisma.items.findUnique({
            where: {
                id: id
            },
            include: {
                category: true
            }
        })

        if (!result) {
            throw new ResponseError(400, "Item Not Found")
        }

        const logItem = await prisma.$queryRaw<LogResponse[]>`
            SELECT 
                la.reason as clause, 
                la.created_at as time, 
                u.full_name as user_name 
            FROM log_activities la 
            LEFT JOIN users u ON la.user_id = u.id 
            WHERE subject_id = ${id} AND module = 'ITEM'
        `

        return toItemResponse(result, logItem)
    }

    static async itemGetAll(): Promise<ItemResponse[]> {
        const result = await prisma.items.findMany({
            include: {
                category: true
            }
        })

        return toItemResponseGetAll(result)
    }

    static async itemDeactive(id: number): Promise<ItemResponse> {
        const result = await prisma.items.update({
            where: {
                id: id
            },
            data: {
                isActive: false
            },
            include: {
                category: true
            }
        })

        if (!result) {
            throw new ResponseError(404, "Item Not Found")
        }
        
        return toItemResponse(result)
    }

    // static async itemUsed()
}