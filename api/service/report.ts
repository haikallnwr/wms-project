import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { ReportPurchaseOrderQuery, ReportPurchaseOrderResponse, ReportReceiveItemQuery, ReportReceiveItemResponse, toReportPurchaseOrderResponse, toReportReceiveItemResponse } from "../model/report";

export class ReportService {
    /**
     * @name validateQueryReportPurchaseOrder
     * @description
     * This is global function to validate query from handler layer (it's useable for all function in this class) for purchase order query
     * 
     * @param query type object for validate ReportPurchaseOrderQuery
     * @returns 
     * It will return of data validated
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     */
    static async validateQueryReportPurchaseOrder(query: ReportPurchaseOrderQuery) {
        return await Validation.validate(UseValidation.REPORT_PO_QUERY, query) as ReportPurchaseOrderQuery

    }

    /**
     * @name whereClausePurchaseOrderBuilder
     * @description
     * This is global function to clause condition of purchase order report
     * 
     * @param query type object for query ReportPurchaseOrderQuery
     * @returns 
     * It will return of clause condition for query report purchase order service
     * 
     */
    static whereClausePurchaseOrderBuilder(validateQuery: ReportPurchaseOrderQuery) {
        return {
            created_at: {
                gte: validateQuery.from_date,
                lte: validateQuery.to_date
            },

            ...(validateQuery.warehouse_ids?.length && {
                warehouse_id: {
                    in: validateQuery.warehouse_ids
                }
            }),

            ...(validateQuery.status?.length && {
                status: {
                    in: validateQuery.status
                }
            }),

            ...(validateQuery.item_ids?.length && {
                purchaseOrderDetails: {
                    some: {
                        item_id: {
                            in: validateQuery.item_ids
                        }
                    }
                }
            })
        }
    }

    /**
     * @name reportPurchaseOrderDetail
     * @description 
     * This function will be get data from "purchase_orders". How to this function works ?
     * 1. First it will get purchase order with custom condition from query handler (it will return bad request is data null)
     * 2. After success, it will response array of ReportPurchaseOrderResponse
     *
     * @method POST 
     * @param query type of object ReportPurchaseOrderQuery
     * 
     * @returns ReportPurchaseOrderResponse[]
     * It will return data purchase order with detail item of purchasing, supplier, and warehouse, receive code, etc (array of ReportPurchaseOrderResponse)
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async reportPurchaseOrderDetail(query: ReportPurchaseOrderQuery): Promise<ReportPurchaseOrderResponse[]> {
        const validateQuery = await this.validateQueryReportPurchaseOrder(query)
        const clause = this.whereClausePurchaseOrderBuilder(validateQuery)
        const result = await prisma.purchase_orders.findMany({
            where: clause,
            select: {
                id: true,
                code: true,
                remarks: true,
                updated_at: true,
                created_at: true,
                status: true,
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
                        item: {
                            select: {
                                item_brand: true,
                                item_name: true,
                                sku: true
                            }
                        },
                        qty: true,
                    },
                }
            }
        })

        if (!result) {
            throw new ResponseError(400, "Data hasn't been report po ")
        }

        return toReportPurchaseOrderResponse(result)
    }

    /**
     * @name reportPurchaseOrderSummaryStatus
     * @description 
     * This function will be get data summary from "purchase_orders" by status. How to this function works ?
     * 1. First it will get purchase order with custom condition from query handler (it will return bad request is data null)
     * 2. After success, it will response summary of purchase order by status
     *
     * @method POST 
     * @param query type of object ReportPurchaseOrderQuery
     * 
     * @returns any
     * It will response summary of purchase order by status
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async reportPurchaseOrderSummaryStatus(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReportPurchaseOrder(query)
        const result = await prisma.purchase_orders.groupBy({
             where: {
                ...(validateQuery.status?.length && {
                    status: {
                        in: validateQuery.status
                    }
                }),

                created_at: {
                    gte: validateQuery.from_date,
                    lte: validateQuery.to_date
                },
            },
            by: ['status'],
            _count: {
                _all: true
            },
        })

        if (result.length === 0) {
            throw new ResponseError(400, "Data hasn't been report po")
        }

        const formattedSummary = result.map((item) => ({
            status: item.status,
            count: item._count._all
        }))

        return formattedSummary
    }

     /**
     * @name reportPurchaseOrderSummaryWarehouse
     * @description 
     * This function will be get data summary from "purchase_orders" by warehouse. How to this function works ?
     * 1. First it will get purchase order with custom condition from query handler (it will return bad request is data null)
     * 2. After success, it will response summary of purchase order by warehouse
     *
     * @method POST 
     * @param query type of object ReportPurchaseOrderQuery
     * 
     * @returns any
     * It will response summary of purchase order by warehouse
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async reportPurchaseOrderSummaryWarehouse(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReportPurchaseOrder(query)

        const result = await prisma.purchase_orders.groupBy({
            where: {
                ...(validateQuery.warehouse_ids?.length && {
                    warehouse_id: {
                        in: validateQuery.warehouse_ids
                    }
                }),

                created_at: {
                    gte: validateQuery.from_date,
                    lte: validateQuery.to_date
                },
            },
            by: ['warehouse_id'],
            _count: {
                _all: true
            },
        })

        if (result.length === 0) {
            throw new ResponseError(400, "Data hasn't been report po")
        }

        const warehouse_ids = result.map((item) => item.warehouse_id)

        const warehouseResponse = await prisma.warehouses.findMany({
            where: {
                id: {
                    in: warehouse_ids
                }
            },
            select: {
                id: true,
                name: true
            }
        })

        const formattedSummary = result.map((item) => {
            const warehouse = warehouseResponse.find((w) => w.id === item.warehouse_id)
            return {
                warehouse_name: warehouse?.name,
                total: item._count._all
            }
        })

        return formattedSummary
    }

    /**
     * @name reportPurchaseOrderSummaryWarehouse
     * @description 
     * This function will be get data summary from "purchase_orders" by item. How to this function works ?
     * 1. First it will get purchase order with custom condition from query handler (it will return bad request is data null)
     * 2. After success, it will response summary of purchase order by item
     *
     * @method POST 
     * @param query type of object ReportPurchaseOrderQuery
     * 
     * @returns any
     * It will response summary of purchase order by item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async reportPurchaseOrderSummaryItem(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReportPurchaseOrder(query)

        const result = await prisma.purchase_order_details.groupBy({
            by: ['item_id'],
            where: {
                ...(validateQuery.item_ids?.length && {
                    item_id: {
                        in: validateQuery.item_ids
                    }
                }),

                purchaseOrder: {
                    created_at: {
                        gte: validateQuery.from_date,
                        lte: validateQuery.to_date
                    }
                }
            },
            _sum: {
                qty: true
            },
        })

        if (result.length === 0) {
            throw new ResponseError(400, "Data hasn't been report po")
        }

        const item_ids = result.map((item) => item.item_id)

        const itemReponse = await prisma.items.findMany({
            where: {
                id: {
                    in: item_ids
                }
            },
            select: {
                id: true,
                item_name: true
            }
        })

        const formattedSummary = result.map((item) => {
            const countedItem = itemReponse.find((t) => t.id === item.item_id)
            return {
                item_name: countedItem?.item_name,
                total: item._sum.qty
            }
        })

        return formattedSummary
    }

    /**
     * @name reportPurchaseOrderDetail
     * @description 
     * This function will be get data from "receive_items". How to this function works ?
     * 1. First it will get receive items with custom condition from query handler (it will return bad request is data null)
     * 2. After success, it will response array of ReportReceiveItemResponse
     *
     * @method POST 
     * @param query type of object ReportReceiveItemQuery
     * 
     * @returns ReportReceiveItemResponse[]
     * It will return data receive items detail, in any word it's like detail of receive item, like item , qty of receive, order, outstanding, and base information receive item
     * 
     * @throws ValidationError
     * It will throw error if validation of request have error (like: error of value request, or missing field)
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     *
     */
    static async reportReceiveItem(query: ReportReceiveItemQuery): Promise<ReportReceiveItemResponse[]> {
        const validateQuery = await Validation.validate(UseValidation.REPORT_RI_QUERY, query) as ReportReceiveItemQuery
        const response = await prisma.receive_item_details.findMany({
            where: {
                created_at: {
                    gte: validateQuery.from_date,
                    lte: validateQuery.to_date
                },
                ...(validateQuery.item_ids?.length && {
                    item_id: {
                        in: validateQuery.item_ids
                    }
                }),
                receive_item: {
                    purchaseOrder: {
                        ...(validateQuery.warehouse_ids?.length && {
                            warehouse_id: {
                                in: validateQuery.warehouse_ids
                            }
                        }),

                        ...(validateQuery.supplier_ids?.length && {
                            supplier_id: {
                                in: validateQuery.supplier_ids
                            }
                        })
                    }
                }
            },
            select: {
                order_qty: true,
                outstanding_qty: true,
                receive_qty: true,
                remarks: true,
                item: {
                    select: {
                        item_name: true
                    }
                },
                receive_item: {
                    select: {
                        receive_date: true,
                        code: true,
                        purchaseOrder: {
                            select: {
                                code: true,
                                supplier: {
                                    select: {
                                        name: true
                                    }
                                },
                                warehouse: {
                                    select: {
                                        name: true
                                    }
                                }
                            }
                        },
                        receive: {
                            select: {
                                full_name: true
                            }
                        }
                    }
                }
            }
        })

        return toReportReceiveItemResponse(response)
    }
}