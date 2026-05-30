import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { generatePurchaseOrderCode, PurchaseOrderRequest, PurchaseOrderResponse, PurchaseOrderResponseMarkPO, toPurchaseOrderResponse, toPurchaseOrderResponseGetAll, toPurchaseOrderResponseMarkPO } from "../model/order";

export class OrderService {
    /**
     * @name purchaseOrderRequest
     * @description 
     * This function will be store data into table "purchase_orders". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object PurchaseOrderResponse
     * 
     * @method POST 
     * @param request object request type PurchaseOrderRequest  
     * 
     * @returns PurchaseOrderResponse
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderRequest(request: PurchaseOrderRequest): Promise<PurchaseOrderResponse> {
        const requestValidate = await Validation.validate(UseValidation.PURCHASE_ORDER_REGISTER, request) as PurchaseOrderRequest

        const result = await prisma.$transaction(async (tx) => {
            const newCode = await generatePurchaseOrderCode(tx)
            const stored = await tx.purchase_orders.create({
                data: {
                    warehouse_id: requestValidate.warehouse_id,
                    supplier_id: requestValidate.supplier_id,
                    remarks: requestValidate.remarks,
                    code: newCode,
                    purchaseOrderDetails: {
                        create: requestValidate.order_details.map((item) => ({
                            item_id: item.item_id,
                            qty: item.qty,
                            outstanding_qty: item.qty
                        }))
                    }
                },
                include: {
                    warehouse: {
                        select: {
                            name: true
                        }
                    },
                    supplier: {
                        select: {
                            name: true
                        }
                    },
                    purchaseOrderDetails: {
                        select: {
                            item_id: true,
                            qty: true,
                            item: {
                                select: {
                                    item_name: true
                                }
                            },
                            outstanding_qty: true
                        }
                    }
                }
            })

            return stored
        })

        return toPurchaseOrderResponse(result)
    }

    /**
     * @name purchaseOrderGetDetail
     * @description 
     * This function will be get data in table "purchase_orders" by id condition. How to this function works ?
     * 1. First it will get request from parameter handler layer
     * 2. After get id it call on prisma (db layer) to get data into table (it will return error on middleware, if have bad request)
     * 3. After success get data, it will response with object PurchaseOrderResponse
     * 
     * @method GET 
     * @param id object request type integer  
     * 
     * @returns PurchaseOrderResponse
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderGetDetail(id: number): Promise<PurchaseOrderResponse> {
        const result = await prisma.purchase_orders.findUnique({
            where: {
                id: id
            },
            include: {
                warehouse: {
                    select: {
                        name: true
                    }
                },
                supplier: {
                    select: {
                        name: true
                    }
                },
                purchaseOrderDetails: {
                    select: {
                        item_id: true,
                        qty: true,
                        item: {
                            select: {
                                item_name: true
                            }
                        },
                        outstanding_qty: true
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Purchase Code with this ID Not Found")
        }

        return toPurchaseOrderResponse(result)
    }

    /**
     * @name purchaseOrderGetAll
     * @description 
     * This function will be get data from "purchase_orders". How to this function works ?
     * 1. First it will get purchase order with custom pagination from query handler (it will return bad request is data null)
     * 2. After success, it will response custom object
     *
     * @method GET 
     * @param page query for get page
     * @param perPage query for get data per_page
     * @param query this for search containing of data (seems like, code, item_name, warheouse_name, and supplier_name)
     * 
     * @returns any
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderGetAll(page: number, perPage: number, query: string) {
        const currentPage = page < 1 ? 1 : page
        const take = perPage < 1 ? 10 : perPage

        const skip = (currentPage - 1) * take
        const search = query?.trim() || ""

        const totalData = await prisma.purchase_orders.count({
            where: {
                OR: [
                    {
                        code: {
                            contains: search
                        }
                    },
                    {
                        warehouse: {
                            is: {
                                name: {
                                    contains: search
                                }
                            }
                        }
                    },
                    {
                        supplier: {
                            is: {
                                name: {
                                    contains: search
                                }
                            }
                        }
                    },
                    {
                        purchaseOrderDetails: {
                            some: {
                                item: {
                                    is: {
                                        item_name: {
                                            contains: query
                                        },
                                    }
                                }
                            }
                        }
                    }
                ]
            }
        })

        const result = await prisma.purchase_orders.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        code: {
                            contains: search
                        }
                    },
                    {
                        warehouse: {
                            is: {
                                name: {
                                    contains: search
                                }
                            }
                        }
                    },
                    {
                        supplier: {
                            is: {
                                name: {
                                    contains: search
                                }
                            }
                        }
                    },
                    {
                        purchaseOrderDetails: {
                            some: {
                                item: {
                                    is: {
                                        item_name: {
                                            contains: query
                                        },
                                    }
                                }
                            }
                        }
                    }
                ]
            },
            orderBy: {
                created_at: 'asc'
            },
            include: {
                warehouse: {
                    select: {
                        name: true
                    }
                },
                supplier: {
                    select: {
                        name: true
                    }
                },
                purchaseOrderDetails: {
                    select: {
                        item_id: true,
                        qty: true,
                        item: {
                            select: {
                                item_name: true
                            }
                        },
                        outstanding_qty: true
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Purchase Code trouble get Data")
        }

        return {
            orders: toPurchaseOrderResponseGetAll(result),
            pagination: {
                total_data: totalData,
                total_page: Math.ceil(totalData / take),
                current_page: currentPage,
                per_page: take
            }
        }
    }

    /**
     * @name purchaseOrderGetStatusProcessAndPartial
     * @description 
     * This function will be get data in table "purchase_orders". How to this function works ?
     * 1. It will call on prisma (db layer) to get all data purchase order with custom condition status is Processed or Partial Received
     * 2. After success get data, it will response with array of object PurchaseOrderResponseMarkPO
     * 
     * @method GET 
     * 
     * @returns PurchaseOrderResponseMarkPO[]
     * It will return data  of array purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderGetStatusProcessAndPartial(): Promise<PurchaseOrderResponseMarkPO[]> {
        const result = await prisma.purchase_orders.findMany({
            where: {
                status: {
                    in: ['PARTIAL_RECEIVED', 'PROCESSED','CREATED']
                }
            },
        })

        if (!result) {
            throw new ResponseError(404, "Purchase Code trouble get Data")
        }

        return toPurchaseOrderResponseMarkPO(result)
    }

    /**
     * @name purchaseOrderMarkAsClosed
     * @description 
     * This function will be update status to CLOSED in table "purchase_orders" by id condition. How to this function works ?
     * 1. First it will get request from parameter handler layer
     * 2. After get id it call on prisma (db layer) to get data into table (it will return error on middleware, if have bad request)
     * 3. After success update data, it will response with object PurchaseOrderResponse
     * 
     * @method PUT 
     * @param id object request type integer  
     * 
     * @returns PurchaseOrderResponse
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderMarkAsClosed(id: number): Promise<PurchaseOrderResponse> {
        const result = await prisma.purchase_orders.update({
            where: {
                id: id
            },
            data: {
                status: 'CLOSED'
            },
            include: {
                warehouse: {
                    select: {
                        name: true
                    }
                },
                supplier: {
                    select: {
                        name: true
                    }
                },
                purchaseOrderDetails: {
                    select: {
                        item_id: true,
                        qty: true,
                        item: {
                            select: {
                                item_name: true
                            }
                        },
                        outstanding_qty: true
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Purchase Code with this ID Failed Update")
        }

        return toPurchaseOrderResponse(result)
    }

    /**
     * @name purchaseOrderMarkAsProcessed
     * @description 
     * This function will be update status to PROCESSED in table "purchase_orders" by id condition. How to this function works ?
     * 1. First it will get request from parameter handler layer
     * 2. After get id it call on prisma (db layer) to get data into table (it will return error on middleware, if have bad request)
     * 3. After success update data, it will response with object PurchaseOrderResponse
     * 
     * @method PUT 
     * @param id object request type integer  
     * 
     * @returns PurchaseOrderResponse
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse.
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async purchaseOrderMarkAsProcessed(id: number): Promise<PurchaseOrderResponse> {
        const result = await prisma.purchase_orders.update({
            where: {
                id: id
            },
            data: {
                status: 'PROCESSED'
            },
            include: {
                warehouse: {
                    select: {
                        name: true
                    }
                },
                supplier: {
                    select: {
                        name: true
                    }
                },
                purchaseOrderDetails: {
                    select: {
                        item_id: true,
                        qty: true,
                        item: {
                            select: {
                                item_name: true
                            }
                        },
                        outstanding_qty: true
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Purchase Code with this ID Failed Update")
        }

        return toPurchaseOrderResponse(result)
    }
}