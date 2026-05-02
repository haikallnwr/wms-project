import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { CategoryItemRegister, CategoryItemResponse, ItemRegister, ItemResponse, ItemUsed, ItemUsedResponse, toItemCategoryResponse, toItemCategoryResponseAll, toItemResponse, toItemResponseGetAll, toItemUsed, toItemUsedGetAll } from "../model/item";
import { LogResponse } from "../model/management";

export class ItemService {
    static async itemRegister(request: ItemRegister): Promise<ItemResponse> {
        const itemValidate = Validation.validate(UseValidation.ITEM_REGISTER, request) as ItemRegister
        const result = await prisma.items.create({
            data: {
                sku: itemValidate.sku,
                begin_stock: itemValidate.begin_stock,
                category_id: itemValidate.category_id,
                item_brand: itemValidate.item_brand,
                item_name: itemValidate.item_name,
                uom: itemValidate.uom,
                warehouses: {
                    create: itemValidate.warehouse_ids.map((id) => ({
                        warehouse: {
                            connect: { id },
                        },
                        current_stock: itemValidate.begin_stock
                    }))
                }
            },
            include: {
                category: true,
                warehouses: {
                    include: {
                        warehouse: true
                    }
                }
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
                category: true,
                warehouses: {
                    include: {
                        warehouse: true
                    }
                }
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
                category: true,
                warehouses: {
                    include: {
                        warehouse: true
                    }
                }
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
                category: true,
                warehouses: {
                    include: {
                        warehouse: true
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Item Not Found")
        }

        return toItemResponse(result)
    }

    static async itemUsed(request: ItemUsed): Promise<ItemUsedResponse> {
        const itemUsedValidate = Validation.validate(UseValidation.ITEM_USED, request) as ItemUsed

        const result = await prisma.$transaction(async (tx) => {
            const log = await tx.log_items.create({
                data: {
                    item_id: itemUsedValidate.item_id,
                    qty: itemUsedValidate.qty,
                    warehouse_id: itemUsedValidate.warehouse_id,
                    remarks: itemUsedValidate.remarks,
                    reason: itemUsedValidate.reason
                },
                include: {
                    item: true,
                    warehouse: true
                }
            })

            const stockActionMap = {
                HUMAN_ERROR_PLUS: "increment",
                PENAMBAHAN: "increment",
                HUMAN_ERROR_MINUS: "decrement",
                PENGGUNAAN: "decrement"
            } as const

            const action = stockActionMap[log.reason]

            if (!action) {
                throw new ResponseError(400, `Invalid reason: ${log.reason}`)
            }

            if (action === "increment") {
                await tx.item_warehouses.update({
                    where: {
                        item_id_warehouse_id: {
                            item_id: log.item_id,
                            warehouse_id: log.warehouse_id
                        }
                    },
                    data: {
                        current_stock: {
                            increment: log.qty
                        }
                    }
                })
            } else {
                const updated = await tx.item_warehouses.updateMany({
                    where: {
                        item_id: log.item_id,
                        warehouse_id: log.warehouse_id,
                        current_stock: {
                            gte: log.qty
                        }
                    },
                    data: {
                        current_stock: {
                            decrement: log.qty
                        }
                    }
                })

                if (updated.count === 0) {
                    throw new ResponseError(400, "Insufficient stock")
                }
            }

            return log
        })

        return toItemUsed(result)
    }

    static async itemUsedGetAll(): Promise<ItemUsedResponse[]> {
        const result = await prisma.log_items.findMany({
            include: {
                item: true,
                warehouse: true
            }
        })

        if (!result) {
            throw new ResponseError(404, "Not Having Used Item")
        }

        return toItemUsedGetAll(result)
    }

    static async itemCategoryRegister(request: CategoryItemRegister): Promise<CategoryItemResponse> {
        const categoryValidate = await Validation.validate(UseValidation.CATEGORY_REGISTER, request) as CategoryItemRegister
        const result = await prisma.item_categories.create({
            data: {
                category_name: categoryValidate.category_name,
                description: categoryValidate.description
            }
        })

        return toItemCategoryResponse(result)
    }

    static async itemCategoryGet(id: number): Promise<CategoryItemResponse> {
        const result = await prisma.item_categories.findUnique({
            where: {
                id: id
            }
        })

        if (!result) {
            throw new ResponseError(404, "Category Not Found")
        }

        return toItemCategoryResponse(result)
    }

    static async itemCategoryGetAll(): Promise<CategoryItemResponse[]> {
        const result = await prisma.item_categories.findMany()

        if (!result) {
            throw new ResponseError(404, "Category hasn't been create")
        }
        
        return toItemCategoryResponseAll(result)
    }

    static async itemCategoryDeactive(id: number): Promise<CategoryItemResponse> {
        const result = await prisma.item_categories.update({
            where: {
                id: id
            },
            data: {
                isActive: false
            },
        })

        if (!result) {
            throw new ResponseError(404, "Category Not Found")
        }

        return toItemCategoryResponse(result)
    }
}