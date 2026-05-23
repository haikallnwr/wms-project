import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { CategoryItemRegister, CategoryItemUpdate, ItemRegister, ItemUpdate, ItemUsed } from "../model/item";
import { ItemService } from "../service/item";
import { Logger, storeLog } from "../lib/log";

export class ItemHandler {
    static async itemRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ItemRegister
            const result = await ItemService.itemRegister(request)

            // Store log activities to database
            storeLog(token.id, result.id, `Create new item: ${result.item_name}`, "ITEM")

            // Handling log to return console
            Logger.info(`Success create item, with id: ${result.id}, causer by: ${token.id}`, {
                service: 'ItemService'
            })

            // Response Result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemGetDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request parameter into service layer
            const result = await ItemService.itemGetDetail(id)

            // Handling log to return console
            Logger.info(`Success get detail item, with id: ${id}`, {
                service: 'ItemService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling request parameter into service layer
            const page = Number(req.query.page as string) || 1
            const perPage = Number(req.query.per_page as string) || 10
            const query = req.query.search as string || ""
            const status = req.query.status as string

            const result = await ItemService.itemGetAll(page, perPage, query, status)

            // Handling log to return console
            Logger.info(`Success get all item`, {
                service: 'ItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all item"
                },
                pagination: result.pagination,
                data: result.items
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemDeactive(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Get token n tl to middleware layer
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)
            
            // Handling request into service layer
            const result = await ItemService.itemDeactive(id)

            // storing log into database
            storeLog(token.id, result.id, `Deactive item at: ${result.created_at}`, "ITEM")

            // Handling log to return console
            Logger.info(`Success deactive item, with id: ${id}, causer by: ${token.id}`, {
                service: 'ItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 204,
                    msg: "Success deactive item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemUpdate(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ItemUpdate
            const result = await ItemService.itemUpdate(id, request)

            // storing into log db
            storeLog(token.id, result.id, `Update item of body: ${JSON.stringify(request)}`, "ITEM")

            // Handling log to return console
            Logger.info(`Success update item, with id: ${result.id}, causer by: ${token.id}, and request: ${JSON.stringify(request)}`, {
                service: 'ItemService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemUsed(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as ItemUsed
            const result = await ItemService.itemUsed(request)

            // storing into log db
            storeLog(token.id, result.id, `Used item: ${result.item_name}`, "LOG_ITEM")

            // Handling log to return console
            Logger.info(`Success create inventory adj, with id: ${result.id}, causer by: ${token.id}, and request: ${JSON.stringify(request)}`, {
                service: 'ItemUsedService'
            })

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success used item"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemUsedGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling into service layer
            const page = Number(req.query.page as string) || 1
            const perPage = Number(req.query.per_page as string) || 10
            const query = req.query.search as string || ""
            
            const result = await ItemService.itemUsedGetAll(page, perPage, query)

            // Handling log to return console
            Logger.info(`Success get all inv adjustment`, {
                service: 'ItemUsedService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all log items"
                },
                pagination: result.pagination,
                data: result.items
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemCategoryRegister(req: Request, res: Response, next: NextFunction) {
        try {
            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as CategoryItemRegister
            const result = await ItemService.itemCategoryRegister(request)

            // storing into log db
            storeLog(token.id, result.id, `Create category: ${result.category_name}`, "CATEGORY_ITEM")

            // Handling log to return console
            Logger.info(`Success create category, request: ${JSON.stringify(request)}, causer by: ${token.id},`, {
                service: 'CategoryService'
            })

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success create category"
                },
                data: result
            }) 
        } catch (e) {
            next(e)
        }
    }

    static async itemCategoryGetDetail(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request parameter into service layer
            const result = await ItemService.itemCategoryGet(id)

            // Handling log to return console
            Logger.info(`Success get detail category, id: ${id}`, {
                service: 'CategoryService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get detail category"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemCategoryGetAll(req: Request, res: Response, next: NextFunction) {
        try {
            // Handling into service layer
            const page = Number(req.query.page as string) || 1
            const perPage = Number(req.query.per_page as string) || 10
            const query = req.query.search as string || ""

            const result = await ItemService.itemCategoryGetAll(page, perPage, query)

            // Handling log to return console
            Logger.info(`Success get all category`, {
                service: 'CategoryService'
            })
            
            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all category"
                },
                pagination: result.pagination,
                data: result.categories
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemCategoryDeactive(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Get token n tl to middleware layer
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)
            
            // Handling request into service layer
            const result = await ItemService.itemCategoryDeactive(id)

            // storing log into database
            storeLog(token.id, result.id, `Deactive category at: ${result.created_at}`, "CATEGORY_ITEM")

            // Handling log to return console
            Logger.info(`Success deactive category, id: ${id}, causer by: ${token.id},`, {
                service: 'CategoryService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 204,
                    msg: "Success deactive category"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemCategoryUpdate(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // catch token to get information
            const header = req.headers.authorization
            const token = await getDetailToken(header as string)

            // Handling into service layer
            const request = req.body as CategoryItemUpdate
            const result = await ItemService.itemCategoryUpdate(id, request)

            // storing into log db
            storeLog(token.id, result.id, `Update category of body: ${JSON.stringify(request)}`, "CATEGORY_ITEM")

            // Handling log to return console
            Logger.info(`Success update category, id: ${id}, causer by: ${token.id}, request: ${JSON.stringify(request)}`, {
                service: 'CategoryService'
            })

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success update category"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }

    static async itemGetByWarehouse(req: Request, res: Response, next: NextFunction) {
        try {
            // catch id from parameter
            const id = Number(req.params.id)

            // Handling request parameter into service layer
            const result = await ItemService.itemGetByWarehouse(id)

            // Handling log to return console
            Logger.info(`Success get item by warehouse, with id: ${id}`, {
                service: 'ItemService'
            })

            // Response Result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success item by warehouse"
                },
                data: result
            })
        } catch (e) {
            next(e)
        }
    }
}