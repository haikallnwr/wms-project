import { NextFunction, Request, Response } from "express";
import { getDetailToken } from "../middleware/token";
import { CategoryItemRegister, CategoryItemUpdate, ItemRegister, ItemUpdate, ItemUsed } from "../model/item";
import { ItemService } from "../service/item";
import { storeLog } from "../lib/log";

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
            const result = await ItemService.itemGetAll()

            // Response result into JSON
            res.status(200).json({
                metadata: {
                    code: 200,
                    msg: "Success get all item"
                },
                data: result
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
            storeLog(token.id, result.id, `Update item: ${result.item_name}`, "ITEM")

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
            const result = await ItemService.itemUsedGetAll()

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success get all log items"
                },
                data: result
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
            const result = await ItemService.itemCategoryGetAll()

            // Response result into JSON
            res.status(201).json({
                metadata: {
                    code: 201,
                    msg: "Success get all category"
                },
                data: result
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
            storeLog(token.id, result.id, `Update category: ${result.category_name}`, "CATEGORY_ITEM")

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
}