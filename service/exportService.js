import { reportService } from "./reportService";
import { generateExcel } from "@/lib/excel";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  try {
    const date = new Date(dateString);
    return date.toLocaleString("en-GB", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).replace(",", "");
  } catch (e) {
    return dateString;
  }
};

const mapDetailPO = (detailRaw) => {
  const detailData = [];
  detailRaw.forEach((po) => {
    if (po.items && po.items.length > 0) {
      po.items.forEach((item) => {
        detailData.push({
          "PO Code": po.code,
          "Supplier Name": po.supplier_name,
          "Warehouse Name": po.warehouse_name,
          "Status": po.status,
          "Remarks": po.remarks || "-",
          "Created At": formatDate(po.created_at),
          "Item Name": item.item_name,
          "Item Brand": item.item_brand,
          "SKU": item.sku,
          "Order Qty": item.order_qty,
        });
      });
    } else {
      detailData.push({
        "PO Code": po.code,
        "Supplier Name": po.supplier_name,
        "Warehouse Name": po.warehouse_name,
        "Status": po.status,
        "Remarks": po.remarks || "-",
        "Created At": formatDate(po.created_at),
        "Item Name": "-",
        "Item Brand": "-",
        "SKU": "-",
        "Order Qty": 0,
      });
    }
  });
  return detailData;
};

export const exportService = {
  

  downloadPOByItemReport: async (filters, fileName = "PO_Report_By_Item.xlsx") => {
    try {
      const [detailRes, summaryRes] = await Promise.all([
        reportService.getPurchaseOrderDetail(filters),
        reportService.getPurchaseOrderSummaryByItem(filters)
      ]);

      const detailData = mapDetailPO(detailRes?.data || []);
      const summaryData = (summaryRes?.data || []).map((row) => ({
        "Item Name": row.item_name,
        "Total Order": row.total,
      }));

      const sheets = [
        { sheetName: "Summary by Item", title: "Purchase Order Summary By Item", data: summaryData },
        { sheetName: "Detail PO", title: "Purchase Order Transaction Detail", data: detailData }
      ];

      generateExcel(sheets, fileName, filters);
      return true;
    } catch (error) {
      console.error("Error generating PO By Item Report", error);
      throw error;
    }
  },

 
  downloadPOByWarehouseReport: async (filters, fileName = "PO_Report_By_Warehouse.xlsx") => {
    try {
      const [detailRes, summaryRes] = await Promise.all([
        reportService.getPurchaseOrderDetail(filters),
        reportService.getPurchaseOrderSummaryByWarehouse(filters)
      ]);

      const detailData = mapDetailPO(detailRes?.data || []);
      const summaryData = (summaryRes?.data || []).map((row) => ({
        "Warehouse Name": row.warehouse_name,
        "Total Order": row.total,
      }));

      const sheets = [
        { sheetName: "Summary by Warehouse", title: "Purchase Order Summary By Warehouse", data: summaryData },
        { sheetName: "Detail PO", title: "Purchase Order Transaction Detail", data: detailData }
      ];

      generateExcel(sheets, fileName, filters);
      return true;
    } catch (error) {
      console.error("Error generating PO By Warehouse Report", error);
      throw error;
    }
  },

 
  downloadPOByStatusReport: async (filters, fileName = "PO_Report_By_Status.xlsx") => {
    try {
      const [detailRes, summaryRes] = await Promise.all([
        reportService.getPurchaseOrderDetail(filters),
        reportService.getPurchaseOrderSummaryByStatus(filters)
      ]);

      const detailData = mapDetailPO(detailRes?.data || []);
      const summaryData = (summaryRes?.data || []).map((row) => ({
        "Status": row.status,
        "Total Count": row.count,
      }));

      const sheets = [
        { sheetName: "Summary by Status", title: "Purchase Order Summary By Status", data: summaryData },
        { sheetName: "Detail PO", title: "Purchase Order Transaction Detail", data: detailData }
      ];

      generateExcel(sheets, fileName, filters);
      return true;
    } catch (error) {
      console.error("Error generating PO By Status Report", error);
      throw error;
    }
  },


  downloadReceiveItemReport: async (filters, fileName = "Receive_Item_Report.xlsx") => {
    try {
      const receiveRes = await reportService.getReceiveItem(filters);
      
      const receiveData = (receiveRes?.data || []).map((row) => ({
        "Receive Code": row.receive_code,
        "Purchase Code": row.purchase_code,
        "Receive Date": formatDate(row.receive_date),
        "Warehouse": row.warehouse_name,
        "Supplier": row.supplier_name,
        "Item Name": row.item_name,
        "Order Qty": row.order_qty,
        "Receive Qty": row.receive_qty,
        "Outstanding Qty": row.oustanding_qty,
        "Receive By": row.receive_by,
        "Remarks": row.remarks || "-",
      }));

      generateExcel([{ sheetName: "Receive Item Detail", title: "Receive Item Detail Report", data: receiveData }], fileName, filters);
      return true;
    } catch (error) {
      console.error("Error generating Receive Item Report", error);
      throw error;
    }
  }
};
