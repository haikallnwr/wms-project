import dayjs from "dayjs";
import { prisma } from "../lib/prisma";
import { DSSRestockPriorityResponse, toDSSRestockItemResponse } from "../model/report";

export class NotificationService {
    /**
     * @name reorderPointItem
     * @description
     * It's function about reorder-point, function will get all data item with start date 30 days of month (now). It's like which item has conditional
     * to reorder with 30 day ago. after calculate it will return how many qty must order (bare minimum order for that item). How it works?
     * 1. Use websocket to connect this function
     * 2. socket will be return list item need to reorder
     * 
     */
    static async reorderPointItem() {
        const startDate = dayjs().subtract(30, 'day').startOf('day').toDate()

        const useItem = await prisma.log_items.groupBy({
            by: ['item_id', 'warehouse_id'],
            where: {
                reason: {
                    in: [
                        'PENGGUNAAN',
                        'HUMAN_ERROR_MINUS'
                    ]
                },
                created_at: {
                    gte: startDate
                },
                item: {
                    isActive: true
                }
            },
            _sum: {
                qty: true
            }
        })

        const calculateItem = await Promise.all(
            useItem.map(async (item) => {
                const getInformation = await prisma.item_warehouses.findUnique({
                    where: {
                        item_id_warehouse_id: {
                            item_id: item.item_id,
                            warehouse_id: item.warehouse_id
                        }
                    },
                    select: {
                        current_stock: true,
                        item: {
                            select: {
                                begin_stock: true,
                                item_name: true
                            }
                        },
                        warehouse: {
                            select: {
                                name: true
                            }
                        }
                    }
                })

                if (!getInformation) return null

                const totalUseItem = item._sum.qty ?? 0
                const averageDailyUsage = totalUseItem / 30
                const reorderPoint = (averageDailyUsage * 5) + 10
                const needOrder = getInformation.current_stock <= reorderPoint

                return {
                    item_name: getInformation?.item.item_name,
                    warehouse: getInformation?.warehouse.name,
                    reorder_point: reorderPoint,
                    need_order: needOrder
                }
            })
        )

        return calculateItem.filter(Boolean)
    }

    /**
     * @name dssRestockPriorityItem
     * @description
     * It's function about dss x reorder-point, function will get all data item with start date 30 days of month (now). It's like which item has conditional
     * to reorder with 30 day ago. after calculate it will return how many qty must order (bare minimum order for that item)
     * All that list of reorder , item will be sorted with DSS Algorithm (SAW) to get priority item reorder. How it works?
     * 1. Use endpoint to connect this function (must authorize)
     * 2. Service will return array of object DSSRestockPriorityResponse
     * 
     * @method GET
     * 
     * @returns DSSRestockPriorityResponse[]
     * It will return array of object DSSRestockPriorityResponse
     * 
     * @throws ResponseError
     * It will return if have error while service process to database
     */
    static async dssRestockPriorityItem(): Promise<DSSRestockPriorityResponse[]> {
        const startDate = dayjs().subtract(30, 'day').startOf('day').toDate()

        const useItem = await prisma.log_items.groupBy({
            by: ['item_id', 'warehouse_id'],
            where: {
                reason: {
                    in: [
                        'PENGGUNAAN',
                        'HUMAN_ERROR_MINUS'
                    ]
                },
                created_at: {
                    gte: startDate
                },
                item: {
                    isActive: true
                }
            },
            _sum: {
                qty: true
            }
        })

        const calculateItem = await Promise.all(
            useItem.map(async (item) => {
                const getInformation = await prisma.item_warehouses.findUnique({
                    where: {
                        item_id_warehouse_id: {
                            item_id: item.item_id,
                            warehouse_id: item.warehouse_id
                        }
                    },
                    select: {
                        current_stock: true,
                        item: {
                            select: {
                                begin_stock: true,
                                item_name: true
                            }
                        },
                        warehouse: {
                            select: {
                                name: true
                            }
                        }
                    }
                })

                if (!getInformation) return null
                const totalUseItem = item._sum.qty ?? 0

                // Reorinted ROP for get data item
                const averageDailyUsage = totalUseItem / 30
                const reorderPoint = (averageDailyUsage * 5) + 10

                // calculate gap for get gap stock
                const stockGap = getInformation.current_stock - reorderPoint

                return {
                    warehouse_id: item.warehouse_id,
                    item_id: item.item_id,
                    item_name: getInformation?.item.item_name,
                    warehouse: getInformation?.warehouse.name,
                    reorder_point: reorderPoint,
                    stock_gap: stockGap,
                    total_usage: totalUseItem,
                    begin_stock: getInformation.item.begin_stock,
                    average_daily_usage: averageDailyUsage,
                    current_stock: getInformation.current_stock
                }
            })
        )

        // filter item who have reorder point
        const filterItem = calculateItem.filter(Boolean) as any[]
        const reorderFilter = filterItem.filter(
            item => item.current_stock <= item.reorder_point
        )

        if (!reorderFilter.length) {
            return []
        }

        // Saw Operation
        // C1 = Stock Gap (cost)
        // C2 = Average Daily Usage (benefit)
        // C3 = Current Stock (cost)

        const weights = {
            stock_gap: 0.5,
            average_daily_usage: 0.3,
            current_stock: 0.2
        }

        const minStockGap = Math.min(...reorderFilter.map(i => i.stock_gap))
        const maxUsage = Math.max(...reorderFilter.map(i => i.average_daily_usage))
        const minCurrentStock = Math.min(...reorderFilter.map(i => i.current_stock))

        // Normalize Operation SAW
        const ranked = reorderFilter.map(item => {
            // cost
            // if negative has change to priority
            const stockGapScore = minStockGap / item.stock_gap

            // benefit
            const usageScore = item.average_daily_usage / maxUsage

            // cost
            const currentStockScore = minCurrentStock / item.current_stock

            // Final Score
            const finalScore = (stockGapScore * weights.stock_gap) + (usageScore * weights.average_daily_usage) + (currentStockScore * weights.current_stock)

            return {
                ...item,
                saw_score: Number(finalScore.toFixed(4)),
                criteria_score: {
                    stock_gap: Number(stockGapScore.toFixed(4)),
                    usage: Number(usageScore.toFixed(4)),
                    current_stock: Number(currentStockScore.toFixed(4))
                }
            }
        })

        // Sorting by Descending
        ranked.sort(
            (a, b) => b.saw_score - a.saw_score
        )


        // Return data for Dashboard DSS
        return ranked.map((item, index) =>
            toDSSRestockItemResponse({
                rank: index + 1,
                item_id: item.item_id,
                item_name: item.item_name,
                warehouse: item.warehouse,
                begin_stock: item.begin_stock,
                current_stock: item.current_stock,
                total_usage: item.total_usage,
                average_daily_usage: item.average_daily_usage,
                reorder_point: item.reorder_point,
                stock_gap: item.stock_gap,
                saw_score: item.saw_score,
                priority:
                    item.saw_score >= 1
                        ? 'HIGH'
                        : item.saw_score >= 0.6
                            ? 'MEDIUM'
                            : 'LOW'
            })
        )
    }
}