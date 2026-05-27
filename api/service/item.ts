import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { CategoryItemRegister, CategoryItemResponse, CategoryItemUpdate, ItemRegister, ItemResponse, ItemUpdate, ItemUsed, ItemUsedResponse, ItemWarehouseListResponse, toItemCategoryResponse, toItemCategoryResponseAll, toItemResponse, toItemResponseGetAll, toItemUsed, toItemUsedGetAll, toItemWarehouseResponseGetAll } from "../model/item";
import { LogResponse } from "../model/management";

export class ItemService {
    /**
     * @name itemRegister
     * @description 
     * This function will be store data into table "items". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object ItemResponse
     * 
     * @method POST 
     * @param request object request type ItemRegister  
     * 
     * @returns Promise<ItemResponse>
     * It will return data item and will return category and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name itemGetDetail
     * @description 
     * This function will be get data from "items" with condition id item. How to this function works ?
     * 1. First it will findUnique with id item from parameter handler (it will return bad request is data null)
     * 2. After success, it will response with object ItemResponse
     *
     * @method GET 
     * @param id object request type is number  
     * 
     * @returns Promise<ItemResponse>
     * It will return data item and will return category and warehouse assign that item and log of item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     *
     */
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

    /**
     * @name itemGetAll
     * @description 
     * This function will be get data from "items". How to this function works ?
     * 1. First it will get item with custom pagination from query handler (it will return bad request is data null)
     * 2. After success, it will response custom object
     *
     * @method GET 
     * @param page query for get page
     * @param perPage query for get data per_page
     * @param query this for search containing of data (seems like, item_name, item_brand, sku, category)
     * @param status query conditional it will return all status if handler not request 
     * 
     * @returns any
     * It will return data item and will return category and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     *
     */
    static async itemGetAll(page: number, perPage: number, query: string, status?: string) {
        const currentPage = page < 1 ? 1 : page
        const take = perPage < 1 ? 10 : perPage

        const skip = (currentPage - 1) * take
        const search = query?.trim()
        const statsToBoolean: boolean | undefined = status === "true"  ? true : status === "false" ? false : undefined
        
        const totalData = await prisma.items.count({
            where: {
                OR: [
                    {
                        item_name: {
                            contains: search
                        }
                    },
                    {
                        item_brand: {
                            contains: search
                        }
                    },
                    {
                        sku: {
                            contains: search
                        }
                    },
                    {
                        category: {
                            is: {
                                category_name: {
                                    contains: search
                                }
                            }
                        }
                    },
                ],
                ...(statsToBoolean !== undefined && {
                    isActive: statsToBoolean
                })
            }
        })


        const result = await prisma.items.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        item_name: {
                            contains: search
                        }
                    },
                    {
                        item_brand: {
                            contains: search
                        }
                    },
                    {
                        sku: {
                            contains: search
                        }
                    },
                    {
                        category: {
                            is: {
                                category_name: {
                                    contains: search
                                }
                            }
                        }
                    },
                ],
                ...(statsToBoolean !== undefined && {
                    isActive: statsToBoolean
                })
            },
            orderBy: {
                created_at: 'asc'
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

        return {
            items: toItemResponseGetAll(result),
            pagination: {
                total_data: totalData,
                total_page: Math.ceil(totalData / take),
                current_page: currentPage,
                per_page: take
            }
        }
    }

    /**
     * @name itemUpdate
     * @description 
     * This function will be update data into table "items" with condition id item and custom data updated. How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value, overall in update it optional all field, might be validate type only)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request) with custom condition (id item)
     * 3. After success update, it will response with object ItemResponse
     *
     * @method PUT 
     * @param id parameter from handler layer for condition db layer
     * @param request object request type ItemUpdate  
     * 
     * @returns Promise<ItemResponse>
     * It will return data item and will return category and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     *
     */
    static async itemUpdate(id: number, request: ItemUpdate): Promise<ItemResponse> {
        const itemValidate = await Validation.validate(UseValidation.ITEM_UPDATE, request) as ItemUpdate

        const existingItem = await prisma.items.findUnique({
            where: { id },
            include: { warehouses: true }
        })

        if (!existingItem) {
            throw new ResponseError(404, "Item not found")
        }

        let warehousesUpdate = undefined

        if (itemValidate.warehouse_ids !== undefined) {
            const existingIds = existingItem.warehouses.map(w => w.warehouse_id)
            const newIds = itemValidate.warehouse_ids

            const addWarehouse = newIds.filter(id => !existingIds.includes(id))
            const removeWarehouse = existingIds.filter(id => !newIds.includes(id))

            warehousesUpdate = {
                create: addWarehouse.map(id => ({
                    warehouse: {
                        connect: { id }
                    },
                    current_stock: existingItem.begin_stock ?? 0
                })),
                deleteMany: removeWarehouse.map(id => ({
                    warehouse_id: id
                }))
            }
        }

        const result = await prisma.items.update({
            where: { id },
            data: {
                sku: itemValidate.sku,

                ...(itemValidate.category_id !== undefined && {
                    category: itemValidate.category_id === null
                        ? { disconnect: true }
                        : { connect: { id: itemValidate.category_id } }
                }),

                item_brand: itemValidate.item_brand,
                item_name: itemValidate.item_name,
                uom: itemValidate.uom,

                ...(warehousesUpdate && {
                    warehouses: warehousesUpdate
                })
            },

            include: {
                category: true,
                warehouses: {
                    include: { warehouse: true }
                }
            }
        })

        return toItemResponse(result)
    }

    /**
     * @name itemDeactive
     * @description 
     * This function will be update status into table "items" with condition id item value isActive to be false. How to this function works ?
     * 1. First it will get id from handler layer (parameter request)
     * 2. After get id from parameter, it call on prisma (db layer) to update value isActive to false
     * 3. After success update, it will response with object ItemResponse
     *
     * @method DELETE 
     * @param id parameter from handler layer for condition db layer
     * 
     * @returns Promise<ItemResponse>
     * It will return data item and will return category and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     *
     */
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

    /**
     * @name itemUsed
     * @description 
     * This function will be store data into table "log_items". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object ItemUsedResponse
     * 
     * @method POST 
     * @param request object request type ItemUsed  
     * 
     * @returns Promise<ItemUsedResponse>
     * It will return data item and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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
                PENGGUNAAN: "decrement",
                RECEIVED_ITEM: "increment"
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

    /**
     * @name itemUsedGetAll
     * @description 
     * This function will be get data from "log_items" with condition status isn't RECEIVE_ITEM . How to this function works ?
     * 1. First it will get item with custom pagination from query handler (it will return bad request is data null)
     * 2. After success, it will response custom object
     * 
     * @method GET 
     * @param page query for get page
     * @param perPage query for get data per_page
     * @param query this for search containing of data (seems like, item_name, warehouse_name)
     * 
     * @returns any
     * It will return data item used and warehouse assign that item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
    static async itemUsedGetAll(page: number, perPage: number, query: string) {
        const currentPage = page < 1 ? 1 : page
        const take = perPage < 1 ? 10 : perPage

        const skip = (currentPage - 1) * take
        const search = query?.trim()


        const totalData = await prisma.log_items.count({
            where: {
                reason: {
                    not: 'RECEIVED_ITEM'
                },
                ...(search && {
                    OR: [
                        {

                            warehouse: {
                                is: {
                                    name: {
                                        contains: query,
                                    }
                                }
                            }
                        },
                        {
                            item: {
                                is: {
                                    item_name: {
                                        contains: query,
                                    }
                                }
                            },
                        }
                    ]
                })
            },
        })

        const result = await prisma.log_items.findMany({
            skip: skip,
            take: take,
            where: {
                reason: {
                    not: 'RECEIVED_ITEM'
                },
                ...(search && {
                    OR: [
                        {

                            warehouse: {
                                is: {
                                    name: {
                                        contains: query,
                                    }
                                }
                            }
                        },
                        {
                            item: {
                                is: {
                                    item_name: {
                                        contains: query,
                                    }
                                }
                            },
                        }
                    ]
                })
            },
            include: {
                item: true,
                warehouse: true
            },
            orderBy: {
                created_at: 'asc'
            }
        })

        if (!result) {
            throw new ResponseError(404, "Not Having Used Item")
        }

        return {
            items: toItemUsedGetAll(result),
            pagination: {
                total_data: totalData,
                total_page: Math.ceil(totalData / take),
                current_page: currentPage,
                per_page: take

            }
        }
    }

    /**
     * @name itemCategoryRegister
     * @description 
     * This function will be store data into table "item_categories". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object CategoryItemResponse
     * 
     * @method POST 
     * @param request object request type CategoryItemRegister  
     * 
     * @returns Promise<CategoryItemResponse>
     * It will return data category
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name itemCategoryGet
     * @description 
     * This function will be get data from "item_categories" with condition id item. How to this function works ?
     * 1. First it will findUnique with id item from parameter handler (it will return bad request is data null)
     * 2. After success, it will response with object CategoryItemResponse
     * 
     * @method GET 
     * @param id object request type number get from handler layer
     * 
     * @returns Promise<CategoryItemResponse>
     * It will return data category
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name itemCategoryGetAll
     * @description 
     * This function will be get data from "item_categories". How to this function works ?
     * 1. First it will get item with custom pagination from query handler (it will return bad request is data null)
     * 2. After success, it will response custom object
     *
     * @method GET 
     * @param page query for get page
     * @param perPage query for get data per_page
     * @param query this for search containing of data (seems like, name, description)
     * 
     * @returns any
     * It will return array of data category
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
    static async itemCategoryGetAll(page: number, perPage: number, query: string) {
        const currentPage = page < 1 ? 1 : page
        const take = perPage < 1 ? 10 : perPage

        const skip = (currentPage - 1) * take
        const search = query?.trim() || ""

        const totalData = await prisma.item_categories.count({
            where: {
                OR: [
                    {
                        category_name: {
                            contains: search
                        }
                    },
                    {
                        description: {
                            contains: search
                        }
                    }
                ]
            }
        })

        const result = await prisma.item_categories.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        category_name: {
                            contains: search
                        }
                    },
                    {
                        description: {
                            contains: search
                        }
                    }
                ]
            },
            orderBy: {
                created_at: 'asc'
            }
        })

        if (!result) {
            throw new ResponseError(404, "Category hasn't been create")
        }

        return {
            categories: toItemCategoryResponseAll(result),
            pagination: {
                total_data: totalData,
                total_page: Math.ceil(totalData / take),
                current_page: currentPage,
                per_page: take

            }
        }
    }

    /**
     * @name itemCategoryDeactive
     * @description 
     * This function will be update status into table "item_categories" with condition id item value isActive to be false. How to this function works ?
     * 1. First it will get id from handler layer (parameter request)
     * 2. After get id from parameter, it call on prisma (db layer) to update value isActive to false
     * 3. After success update, it will response with object CategoryItemResponse
     * 
     * @method DELETE 
     * @param id object request type number get from handler layer
     * 
     * @returns Promise<CategoryItemResponse>
     * It will return data category
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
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

    /**
     * @name itemCategoryUpdate
     * @description 
      * This function will be update data into table "item_categories" with condition id item and custom data updated. How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value, overall in update it optional all field, might be validate type only)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request) with custom condition (id item)
     * 3. After success update, it will response with object CategoryItemResponse
     *
     * @method PUT 
     * @param id parameter from handler layer for condition db layer
     * @param request object request type CategoryItemUpdate  
     * 
     * @returns Promise<CategoryItemResponse>
     * It will return data category
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
    static async itemCategoryUpdate(id: number, request: CategoryItemUpdate): Promise<CategoryItemResponse> {
        const categoryValidate = await Validation.validate(UseValidation.CATEGORY_UPDATE, request) as CategoryItemUpdate
        const result = await prisma.item_categories.update({
            where: {
                id: id
            },
            data: {
                category_name: categoryValidate.category_name,
                description: categoryValidate.description
            }
        })

        if (!result) {
            throw new ResponseError(404, "Category Not Found")
        }


        return toItemCategoryResponse(result)
    }

    /**
     * @name itemGetByWarehouse
     * @description 
     * This function will be get data from "item_warehouses" with condition id item. How to this function works ?
     * 1. First it will findUnique with id item from parameter handler (it will return bad request is data null)
     * 2. After success, it will response with object ItemWarehouseListResponse[]
     * 
     * @method GET 
     * @param warehouse_id object request type number get from handler layer
     * 
     * @returns Promise<ItemWarehouseListResponse[]>
     * It will return data item with warehouse detail
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to save database
     *
     */
    static async itemGetByWarehouse(warehouse_id: number): Promise<ItemWarehouseListResponse[]> {
        const result = await prisma.item_warehouses.findMany({
            where: {
                warehouse_id: warehouse_id,
                item: {
                    isActive: true
                }
            },
            include: {
                item: true,
                warehouse: true
            }
        })

        if (!result) {
            throw new ResponseError(404, "Item with this warehouse not found")
        }

        return toItemWarehouseResponseGetAll(result)
    }
}