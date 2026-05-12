import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { ReportPurchaseOrderQuery, ReportPurchaseOrderResponse, ReportReceiveItemQuery, ReportReceiveItemResponse, toReportPurchaseOrderResponse, toReportReceiveItemResponse } from "../model/report";

export class ReportService {
    static async validateQueryReport(query: ReportPurchaseOrderQuery) {
        return await Validation.validate(UseValidation.REPORT_PO_QUERY, query) as ReportPurchaseOrderQuery

    }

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

    static async reportPurchaseOrderDetail(query: ReportPurchaseOrderQuery): Promise<ReportPurchaseOrderResponse[]> {
        const validateQuery = await this.validateQueryReport(query)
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

    static async reportPurchaseOrderSummaryStatus(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReport(query)
        const result = await prisma.purchase_orders.groupBy({
             where: {
                ...(validateQuery.status?.length && {
                    status: {
                        in: validateQuery.status
                    }
                }),

                purchaseOrder: {
                    created_at: {
                        gte: validateQuery.from_date,
                        lte: validateQuery.to_date
                    }
                }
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

    static async reportPurchaseOrderSummaryWarehouse(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReport(query)

        const result = await prisma.purchase_orders.groupBy({
            where: {
                ...(validateQuery.warehouse_ids?.length && {
                    warehouse_id: {
                        in: validateQuery.warehouse_ids
                    }
                }),

                purchaseOrder: {
                    created_at: {
                        gte: validateQuery.from_date,
                        lte: validateQuery.to_date
                    }
                }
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

    static async reportPurchaseOrderSummaryItem(query: ReportPurchaseOrderQuery): Promise<any> {
        const validateQuery = await this.validateQueryReport(query)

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

    static async reportReceiveItem(query: ReportReceiveItemQuery): Promise<ReportReceiveItemResponse[]> {
        const validateQuery = await Validation.validate(UseValidation.REPORT_RI_QUERY, query) as ReportReceiveItemQuery
        const response = await prisma.receive_item_details.findMany({
            where: {
                created_at: {
                    lte: validateQuery.to_date,
                    gte: validateQuery.from_date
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

                        ...(validateQuery.supplier_id?.length && {
                            supplier_id: {
                                in: validateQuery.supplier_id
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