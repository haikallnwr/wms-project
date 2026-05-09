import dayjs from "dayjs";
import { prisma } from "../lib/prisma";

export class NotificationService {
    static async reorderPointItem(){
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
                    reoder_point: reorderPoint,
                    need_order: needOrder
                }
            })
        )

        return calculateItem.filter(Boolean)
    }
}