export type TrendStats = {
    this_month: number
    last_month: number
}

export type ItemSummaryResponse = {
    used_item: TrendStats
    purchase_order: TrendStats
}

export function toItemSummaryResponse(
    usedThisMonth: number, usedLastMonth: number,
    poThisMonth: number, poLastMonth: number
): ItemSummaryResponse {
    return {
        used_item: { this_month: usedThisMonth, last_month: usedLastMonth },
        purchase_order: { this_month: poThisMonth, last_month: poLastMonth }
    }
}

export type UsedItemTrendQuery = {
    reason?: string
}

export type UsedItemMonthly = {
    month: string
    total_qty: number
}

export type UsedItemTrendResponse = {
    data: UsedItemMonthly[]
    reasons: string[]
}

export function toUsedItemTrendResponse(
    reasons: string[], data: UsedItemMonthly[]
): UsedItemTrendResponse {
    return { reasons, data }
}

export type POTrendMonthly = {
    month: string
    total_po: number
}

export type POTrendResponse = {
    data: POTrendMonthly[]
}

export function toPOTrendResponse(data: POTrendMonthly[]): POTrendResponse {
    return { data }
}

export type overallSummaryResponse = {
    total_item: number,
    total_warehouse: number,
    total_supplier: number,
    total_item_categories: number,
}

export function toOverallSummaryResponse(
    total_item: number, total_warehouse: number,
    total_supplier: number, total_item_categories: number
): overallSummaryResponse {
    return { total_item, total_warehouse, total_supplier, total_item_categories }
}

export type RecentActivityItem = {
    id: number
    user_name: string
    reason: string
    module: string
    created_at: Date
}

export type RecentActivityResponse = {
    data: RecentActivityItem[]
}

export function toRecentActivityResponse(data: RecentActivityItem[]): RecentActivityResponse {
    return { data }
}

export type UsedItemReasonItem = {
    reason: string
    count: number
}

export type UsedItemReasonSummaryResponse = {
    data: UsedItemReasonItem[]
}

export function toUsedItemReasonSummaryResponse(data: UsedItemReasonItem[]): UsedItemReasonSummaryResponse {
    return { data }
}

export type ItemInOutQuantityResponse = {
    total_in: number
    total_out: number
}

export function toItemInOutQuantityResponse(
    totalIn: number,
    totalOut: number
): ItemInOutQuantityResponse {
    return {
        total_in: totalIn,
        total_out: totalOut
    }
}

export type POStatusSummaryItem = {
    status: string
    count: number
}

export type POStatusSummaryResponse = {
    data: POStatusSummaryItem[]
}

export function toPOStatusSummaryResponse(data: POStatusSummaryItem[]): POStatusSummaryResponse {
    return { data }
}
