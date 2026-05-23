import { ResponseError } from "../lib/error";
import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { generatePurchaseOrderCode, PurchaseOrderRequest, PurchaseOrderResponse, toPurchaseOrderResponse, toPurchaseOrderResponseGetAll } from "../model/order";

export class OrderService {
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

    static async purchaseOrderGetStatusProcessAndPartial(): Promise<PurchaseOrderResponse[]> {
        const result = await prisma.purchase_orders.findMany({
            where: {
                status: {
                    in: ['PARTIAL_RECEIVED', 'PROCESSED']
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

        if (!result) {
            throw new ResponseError(404, "Purchase Code trouble get Data")
        }

        return toPurchaseOrderResponseGetAll(result)
    }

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