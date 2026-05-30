import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { generateReceiveItemCode, ReceiveItemDetailRequest, ReceiveItemRequest, ReceiveItemResponse, toReceiveItemResponse, toReceiveItemResponseGetAll } from "../model/order";

export class ReceiveService {
    /**
     * @name receiveItemRegister
     * @description 
     * This function will be store data into table "receive_items". How to this function works ?
     * 1. First it will validate request from handler layer (it will return error on middleware if missing or incorrect type value)
     * 2. After validate it call on prisma (db layer) to save data into table (it will return error on middleware, if have bad request)
     * 3. After success create, it will response with object ReceiveItemResponse
     * 
     * @method POST 
     * @param request type object request of ReceiveItemRequest
     * @param uname_create type object request of string (whom created receive item)
     * 
     * @returns ReceiveItemResponse
     * This will return of data recieve item, with some detail like, purchase order detail, and item received detail
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     * 
     */
    static async receiveItemRegister(request: ReceiveItemRequest, uname_create: number): Promise<ReceiveItemResponse> {
        const requestValidate = await Validation.validate(UseValidation.RECEIVE_ITEM_REGISTER, request) as ReceiveItemRequest
        const result = await prisma.$transaction(async (tx) => {
            const newCode = await generateReceiveItemCode(tx)
            const checkPurchaseOrder = await tx.purchase_orders.findUnique({
                where: {
                    id: requestValidate.purchase_order_id,
                },
                include: {
                    purchaseOrderDetails: {
                        include: {
                            item: true
                        }
                    }
                }
            })

            if (!checkPurchaseOrder) {
                throw new ResponseError(404, "Sorry this PO Not Found")
            }

            const stillHasOutstanding = checkPurchaseOrder.purchaseOrderDetails.some((detail) => detail.outstanding_qty > 0)

            if (!stillHasOutstanding) {
                throw new ResponseError(400, "All items already fully received")
            }

            for (const poItem of checkPurchaseOrder.purchaseOrderDetails) {
                const receivedItem = requestValidate.items.find(
                    (item) =>
                        item.item_id === poItem.item_id
                )

                if (!receivedItem) continue

                if (receivedItem.receive_qty <= 0) {
                    throw new ResponseError(400, `${poItem.item.item_name} receive qty must be greater than 0`
                    )
                }

                if (receivedItem.receive_qty > poItem.outstanding_qty) {
                    throw new ResponseError(400, `Receive qty for ${poItem.item.item_name} exceeds outstanding qty`)
                }
            }

            const responseReceiveItem = await tx.receive_items.create({
                data: {
                    code: newCode,
                    purchase_code_id: requestValidate.purchase_order_id,
                    receive_date: requestValidate.receive_date,
                    received_by: uname_create,
                    remarks: requestValidate.remarks,
                    receiveItemDetails: {
                        create:
                            checkPurchaseOrder.purchaseOrderDetails.map((poItem) => {
                                const receivedItem = requestValidate.items.find(
                                    (item) =>
                                        item.item_id === poItem.item_id
                                )

                                const receiveQty = receivedItem?.receive_qty ?? 0

                                return {
                                    item: {
                                        connect: {
                                            id: poItem.item_id
                                        }
                                    },

                                    order_qty: poItem.qty,
                                    receive_qty: receiveQty,
                                    outstanding_qty: poItem.outstanding_qty - receiveQty,
                                    remarks: receivedItem?.remarks ?? ""
                                }
                            })
                    }
                },

                include: {
                    purchaseOrder: {
                        select: {
                            code: true,
                            warehouse_id: true
                        }
                    },

                    receive: {
                        select: {
                            full_name: true
                        }
                    },

                    receiveItemDetails: {
                        select: {
                            order_qty: true,
                            outstanding_qty: true,
                            receive_qty: true,
                            remarks: true,

                            item: {
                                select: {
                                    item_name: true,
                                    id: true
                                }
                            }
                        }
                    }
                }
            })

            for (const detail of responseReceiveItem.receiveItemDetails) {
                if (detail.receive_qty <= 0) {
                    continue
                }

                await tx.log_items.create({
                    data: {
                        item_id: detail.item.id,
                        qty: detail.receive_qty,
                        warehouse_id: responseReceiveItem.purchaseOrder.warehouse_id,
                        reason: 'RECEIVED_ITEM',
                        remarks: detail.remarks
                    }
                })

                await tx.item_warehouses.update({
                    where: {
                        item_id_warehouse_id: {
                            warehouse_id: responseReceiveItem.purchaseOrder.warehouse_id,
                            item_id: detail.item.id
                        }
                    },
                    data: {
                        current_stock: {
                            increment: detail.receive_qty
                        }
                    }
                })

                await tx.purchase_order_details.updateMany({
                    where: {
                        purchase_order_id: request.purchase_order_id,
                        item_id: detail.item.id
                    },
                    data: {
                        outstanding_qty: detail.outstanding_qty
                    }
                })

                await tx.log_activities.create({
                    data: {
                        user_id: uname_create,
                        subject_id: detail.item.id,
                        module: "ITEM",
                        reason: `Receive Item: ${newCode} with qty: ${detail.receive_qty}`
                    }
                })
            }

            const remainingOutstanding =
                await tx.purchase_order_details.count({
                    where: {
                        purchase_order_id:
                            request.purchase_order_id,

                        outstanding_qty: {
                            gt: 0
                        }
                    }
                })

            await tx.purchase_orders.update({
                where: {
                    id: request.purchase_order_id
                },

                data: {
                    status:
                        remainingOutstanding > 0
                            ? 'PARTIAL_RECEIVED'
                            : 'COMPLETED'
                }
            })

            return responseReceiveItem
        })

        return toReceiveItemResponse(result)
    }

    /**
     * @name receiveItemGetDetail
     * This function will be get data in table "receive_items" by id condition. How to this function works ?
     * 1. First it will get request from parameter handler layer
     * 2. After get id it call on prisma (db layer) to get data into table (it will return error on middleware, if have bad request)
     * 3. After success get data, it will response with object ReceiveItemResponse
     * 
     * @method GET 
     * @param id object request type integer  
     * 
     * @returns ReceiveItemResponse
     * This will return of data recieve item, with some detail like, purchase order detail, and item received detail
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     * 
     */
    static async receiveItemGetDetail(id: number): Promise<ReceiveItemResponse> {
        const result = await prisma.receive_items.findUnique({
            where: {
                id: id
            },
            include: {
                purchaseOrder: {
                    select: {
                        code: true,
                        warehouse_id: true
                    }
                },
                receive: {
                    select: {
                        full_name: true
                    }
                },
                receiveItemDetails: {
                    select: {
                        order_qty: true,
                        outstanding_qty: true,
                        receive_qty: true,
                        remarks: true,
                        item: {
                            select: {
                                item_name: true,
                                id: true
                            }
                        }
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(404, "Sorry, this receive item not found")
        }

        return toReceiveItemResponse(result)
    }

    /**
     * @name receiveItemGetAll
     * This function will be get data from "receive_items". How to this function works ?
     * 1. First it will get receive items with custom pagination from query handler (it will return bad request is data null)
     * 2. After success, it will response custom object
     *
     * @method GET 
     * @param page query for get page
     * @param perPage query for get data per_page
     * @param query this for search containing of data (seems like, code, item_name, warheouse_name, and supplier_name)
     * 
     * @returns any
     * This will return of data array recieve item, with some detail like, purchase order detail, and item received detail
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     * 
     */
    static async receiveItemGetAll(page: number, perPage: number, query: string) {
        const currentPage = page < 1 ? 1 : page
        const take = perPage < 1 ? 10 : perPage

        const skip = (currentPage - 1) * take

        const search = query?.trim() || ""
        const totalData = await prisma.receive_items.count({
            where: {
                OR: [
                    {
                        code: {
                            contains: search
                        }
                    },
                    {
                        purchaseOrder: {
                            warehouse: {
                                is: {
                                    name: {
                                        contains: search
                                    }
                                }
                            }
                        }
                    },
                    {
                        purchaseOrder: {
                            supplier: {
                                is: {
                                    name: {
                                        contains: search
                                    }
                                }
                            }
                        }
                    },
                    {
                        receiveItemDetails: {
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

        const result = await prisma.receive_items.findMany({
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
                        purchaseOrder: {
                            warehouse: {
                                is: {
                                    name: {
                                        contains: search
                                    }
                                }
                            }
                        }
                    },
                    {
                        purchaseOrder: {
                            supplier: {
                                is: {
                                    name: {
                                        contains: search
                                    }
                                }
                            }
                        }
                    },
                    {
                        receiveItemDetails: {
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
                receive_date: 'asc'
            },
            include: {
                purchaseOrder: {
                    select: {
                        code: true,
                        warehouse_id: true
                    }
                },
                receive: {
                    select: {
                        full_name: true
                    }
                },
                receiveItemDetails: {
                    select: {
                        order_qty: true,
                        outstanding_qty: true,
                        receive_qty: true,
                        remarks: true,
                        item: {
                            select: {
                                item_name: true,
                                id: true
                            }
                        }
                    }
                }
            }
        })

        if (!result) {
            throw new ResponseError(400, "Sorry, receive item not found")
        }

        return {
            receives: toReceiveItemResponseGetAll(result),
            pagination: {
                total_data: totalData,
                total_page: Math.ceil(totalData / take),
                current_page: currentPage,
                per_page: take
            }
        }
    }
}