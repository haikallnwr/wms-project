import { api } from "@/lib/axios"

const url = "/api/reports"

export const reportService = {
    // get report receive item
    getReceiveItem: async (body) => {
        const response = await api.post(`${url}/receive_item/detail`, body)
        return response.data
    },

    // get report purchase order detail
    getPurchaseOrderDetail: async (body) => {
        const response = await api.post(`${url}/purchase_order/detail`, body)
        return response.data
    },

    // get report purchase order detail
    getPurchaseOrderSummaryByStatus: async (body) => {
        const response = await api.post(`${url}/purchase_order/summary/status`, body)
        return response.data
    },

    // get report purchase order detail
    getPurchaseOrderSummaryByWarehouse: async (body) => {
        const response = await api.post(`${url}/purchase_order/summary/warehouse`, body)
        return response.data
    },

    // get report purchase order detail
    getPurchaseOrderSummaryByItem: async (body) => {
        const response = await api.post(`${url}/purchase_order/summary/item`, body)
        return response.data
    }
}