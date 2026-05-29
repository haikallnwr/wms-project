import { prisma } from "../lib/prisma";
import { 
    ItemInOutQuantityResponse, ItemSummaryResponse, overallSummaryResponse, 
    POTrendResponse, RecentActivityResponse, UsedItemReasonSummaryResponse,
    toItemInOutQuantityResponse, toItemSummaryResponse, toOverallSummaryResponse,
    toPOTrendResponse, toRecentActivityResponse, toUsedItemReasonSummaryResponse,
    toUsedItemTrendResponse, UsedItemTrendQuery, UsedItemTrendResponse 
} from "../model/dashboard";

export class DashboardService {
    static async getItemSummary(): Promise<ItemSummaryResponse> {
        const now = new Date();
        const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfThisMonth = now;

        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

        const [
            usedThisMonth,
            usedLastMonth,
            poThisMonth,
            poLastMonth
        ] = await Promise.all([
            prisma.log_items.aggregate({
                where: { 
                    created_at: { gte: startOfThisMonth, lte: endOfThisMonth },
                    reason: { not: 'RECEIVED_ITEM' }
                },
                _sum: { qty: true }
            }),
            prisma.log_items.aggregate({
                where: { 
                    created_at: { gte: startOfLastMonth, lte: endOfLastMonth },
                    reason: { not: 'RECEIVED_ITEM' }
                },
                _sum: { qty: true }
            }),
            prisma.purchase_orders.count({
                where: { status: 'COMPLETED', updated_at: { gte: startOfThisMonth, lte: endOfThisMonth } }
            }),
            prisma.purchase_orders.count({
                where: { status: 'COMPLETED', updated_at: { gte: startOfLastMonth, lte: endOfLastMonth } }
            })
        ]);

        return toItemSummaryResponse(
            usedThisMonth._sum.qty || 0,
            usedLastMonth._sum.qty || 0,
            poThisMonth,
            poLastMonth
        );
    }

    static async getUsedItemTrend(request: UsedItemTrendQuery): Promise<UsedItemTrendResponse> {
        const now = new Date();
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        // Build where clause with optional reason filter
        const whereBase: Record<string, unknown> = {
            reason: { not: 'RECEIVED_ITEM' }
        };
        if (request.reason && request.reason !== 'ALL') {
            whereBase.reason = request.reason;
        }

        // Generate 6 months of data in parallel
        const monthQueries = Array.from({ length: 6 }, async (_, i) => {
            const monthOffset = 5 - i; 
            const startOfMonth = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
            const endOfMonth = monthOffset === 0
                ? now
                : new Date(now.getFullYear(), now.getMonth() - monthOffset + 1, 0, 23, 59, 59, 999);

            const result_3 = await prisma.log_items.aggregate({
                where: {
                    ...whereBase,
                    created_at: { gte: startOfMonth, lte: endOfMonth }
                },
                _sum: { qty: true }
            });
            return ({
                month: monthNames[startOfMonth.getMonth()],
                total_qty: result_3._sum.qty || 0
            });
        });

        // Get all distinct reasons for the dropdown filter
        const [monthlyData, reasons] = await Promise.all([
            Promise.all(monthQueries),
            prisma.log_items.findMany({
                select: { reason: true },
                distinct: ['reason']
            })
        ]);

        return toUsedItemTrendResponse(
            reasons.map(r => r.reason).filter(r => r !== 'RECEIVED_ITEM'),
            monthlyData
        );
    }

    static async getUsedItemReasonSummary(): Promise<UsedItemReasonSummaryResponse> {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = now;

        const results = await prisma.log_items.groupBy({
            by: ['reason'],
            where: {
                created_at: { gte: startOfMonth, lte: endOfMonth },
                reason: { not: 'RECEIVED_ITEM' }
            },
            _sum: {
                qty: true
            }
        });

        const data = results.map(r => ({
            reason: r.reason,
            count: Number(r._sum.qty || 0)
        }));

        return toUsedItemReasonSummaryResponse(data);
    }

    static async getPOTrend(): Promise<POTrendResponse> {
        const now = new Date();
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        // Generate 6 months of data in parallel
        const monthQueries = Array.from({ length: 6 }, async (_, i) => {
            const monthOffset = 5 - i; 
            const startOfMonth = new Date(now.getFullYear(), now.getMonth() - monthOffset, 1);
            const endOfMonth = monthOffset === 0
                ? now
                : new Date(now.getFullYear(), now.getMonth() - monthOffset + 1, 0, 23, 59, 59, 999);

            const count = await prisma.purchase_orders.count({
                where: {
                    status: 'COMPLETED',
                    updated_at: { gte: startOfMonth, lte: endOfMonth }
                }
            });
            
            return {
                month: monthNames[startOfMonth.getMonth()],
                total_po: count
            };
        });

        const monthlyData = await Promise.all(monthQueries);

        return toPOTrendResponse(monthlyData);
    }

    static async getOverallSummary():Promise<overallSummaryResponse> {
        const [total_item, total_warehouse, total_supplier, total_item_categories] = await Promise.all([
            prisma.items.count({ where: { isActive: true } }),
            prisma.warehouses.count({ where: { isActive: true } }),
            prisma.suppliers.count({ where: { isActive: true } }),
            prisma.item_categories.count({ where: { isActive: true } })
        ]);

        return toOverallSummaryResponse(
            total_item,
            total_warehouse,
            total_supplier,
            total_item_categories
        );
    }

    static async getRecentActivity(): Promise<RecentActivityResponse> {
        const activities = await prisma.log_activities.findMany({
            take: 10,
            where: {
                reason: {
                    notIn: ['LOGIN_USER', 'GET_DATA_USER', 'CREATE_NEW_USER']
                }
            },
            orderBy: { created_at: 'desc' },
            include: {
                user: {
                    select: { full_name: true }
                }
            }
        });

        const mappedActivities = activities.map(a => ({
            id: a.id,
            user_name: a.user.full_name,
            reason: a.reason,
            module: a.module,
            created_at: a.created_at
        }));

        return toRecentActivityResponse(mappedActivities);
    }

    static async getItemInOutQuantity():Promise<ItemInOutQuantityResponse> {
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

        const [inResult, outResult] = await Promise.all([
            prisma.log_items.aggregate({
                _sum: { qty: true },
                where: {
                    created_at: { gte: start, lte: end },
                    reason: { in: ['RECEIVED_ITEM', 'PENAMBAHAN', 'HUMAN_ERROR_PLUS'] }
                }
            }),
            prisma.log_items.aggregate({
                _sum: { qty: true },
                where: {
                    created_at: { gte: start, lte: end },
                    reason: { in: ['PENGGUNAAN', 'HUMAN_ERROR_MINUS'] }
                }
            })
        ]);

        return toItemInOutQuantityResponse(inResult._sum.qty || 0, outResult._sum.qty || 0);
    }
}
