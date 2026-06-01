import { prisma } from "../lib/prisma";
import { 
    ItemInOutQuantityResponse, ItemSummaryResponse, overallSummaryResponse, 
    POTrendResponse, RecentActivityResponse, UsedItemReasonSummaryResponse,
    toItemInOutQuantityResponse, toItemSummaryResponse, toOverallSummaryResponse,
    toPOTrendResponse, toRecentActivityResponse, toUsedItemReasonSummaryResponse,
    toUsedItemTrendResponse, UsedItemTrendQuery, UsedItemTrendResponse,
    POStatusSummaryResponse, toPOStatusSummaryResponse
} from "../model/dashboard";

export class DashboardService {
    /**
     * @name getItemSummary
     * @description
     * Service of return about item summary (qty used) along of inventory adjustment and purchase order. How it works?
     * 1. It will get range date for count data and aggregate along that range
     * 2. Count in table purchase_orders and log_items for get summary
     * 3. After success, will be return numeric of summary used and purchase order
     * 
     * @method GET
     * 
     * @returns ItemSummaryResponse
     * return of object ItemSummaryResponse , it will be summary of used_item and purchase order
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getUsedItemTrend
     * @description
     * Service of return about trend of used item (count by month), it get from table "log_items" with condition is not receive_item. How it works?
     * 1. It will get range date in 6 month (data get parallel)
     * 2. After that, data will be aggregate with get in condition start time in 12 month and return monthName & counting used item created by reason 
     * 3. After success, will be return object UsedItemTrendResponse and have array of reason and trend used item (in month)
     * 
     * @method GET
     * @param request UsedItemTrendQuery
     * request object of UsedItemTrendQuery for dropdown in frontend
     * 
     * @returns UsedItemTrendResponse
     * return of object UsedItemTrendResponse , it will be summary reason and trend of reason item used (in month)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getUsedItemReasonSummary
     * @description
     * Service of return about summary of reason used item, it get from table "log_items" with condition is not receive_item. How it works?
     * 1. It will get range data and grouping for get summary and qty of summary reason
     * 2. After success, will be return object UsedItemReasonSummaryResponse and have array of data reason with count of reason used
     * 
     * @method GET
     * 
     * @returns UsedItemReasonSummaryResponse
     * return of object UsedItemTrendResponse , it will be summary of used_item
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getPOTrend
     * @description
     * Service of return about trend of purchase order (count by month), it get from table "purchase_orders". How it works?
     * 1. It will get range date in 6 month (data get parallel)
     * 2. After that, data will be aggregate with get in condition start time in 12 month and return monthName & counting of purchase created 
     * 3. After success, will be return object POTrendResponse and have array of month and trend create purchase (in month)
     * 
     * @method GET
     * 
     * @returns POTrendResponse
     * return of object POTrendResponse , it will be summary month and trend create purchase (in month)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getOverallSummary
     * @description
     * Service of return about summary all service (item, warehouse, supplier, and categories). How it works?
     * 1. It will get all data (without condition)
     * 2. After success, will be return object overallSummaryResponse and have summary of service (count)
     * 
     * @method GET
     * 
     * @returns overallSummaryResponse
     * return of object overallSummaryResponse , it will be summary of service
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getRecentActivity
     * @description
     * Service of return about list activity of user. How it works?
     * 1. It will get all data with condition reason activity user is not login, get data user, and create new user
     * 2. After success, will be return object RecentActivityResponse and have list of activity user (like a create item, receive, etc)
     * 
     * @method GET
     * 
     * @returns RecentActivityResponse
     * return of object RecentActivityResponse , it will be return list of activity user (like a create item, receive, etc)
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getItemInOutQuantity
     * @description
     * Service of return about in out item of condition inventory adjustment (data from table "log_items"). How it works?
     * 1. It will get all data with condition of reason log_items
     * 2. After success, will be return object ItemInOutQuantityResponse and have list of in out item
     * 
     * @method GET
     * 
     * @returns ItemInOutQuantityResponse
     * return of object ItemInOutQuantityResponse , it will be return list of in out item
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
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

    /**
     * @name getPOStatusSummary
     * @description
     * Service of return about purchase order status summary. How it works?
     * 1. It will get all data with condition created_at in the current month
     * 2. After success, will be return object POStatusSummaryResponse and have list of status summary
     * 
     * @method GET
     * 
     * @returns POStatusSummaryResponse
     * return of object POStatusSummaryResponse , it will be return list of purchase order status summary
     * 
     * @throws ResponseError
     * It will return if have error while service failed to get data in db layer
     * 
     */
    static async getPOStatusSummary(): Promise<POStatusSummaryResponse> {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = now;

        const results = await prisma.purchase_orders.groupBy({
            by: ['status'],
            where: {
                created_at: { gte: startOfMonth, lte: endOfMonth }
            },
            _count: {
                _all: true
            }
        });

        const data = results.map(r => ({
            status: r.status,
            count: Number(r._count._all)
        }));

        return toPOStatusSummaryResponse(data);
    }
}
