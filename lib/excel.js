import * as XLSX from "xlsx-js-style";
import dayjs from "dayjs";


export const generateExcel = (sheets, fileName, filters = {}) => {
  const workbook = XLSX.utils.book_new();


  let periodStr = "All Time";
  if (filters.from_date && filters.to_date) {
    const from = dayjs(filters.from_date).format("DD MMM YYYY");
    const to = dayjs(filters.to_date).format("DD MMM YYYY");
    periodStr = `${from} to ${to}`;
  }

  let filterDesc = [];
  if (filters.status && filters.status.length > 0) {
    filterDesc.push(`Status: ${filters.status.join(", ")}`);
  }
  if (filters.warehouse_ids && filters.warehouse_ids.length > 0) {
    filterDesc.push(`Warehouse IDs: ${filters.warehouse_ids.join(", ")}`);
  }
  if (filters.item_ids && filters.item_ids.length > 0) {
    filterDesc.push(`Item IDs: ${filters.item_ids.join(", ")}`);
  }
  if (filters.supplier_ids && filters.supplier_ids.length > 0) {
    filterDesc.push(`Supplier IDs: ${filters.supplier_ids.join(", ")}`);
  }
  
  const additionalFilters = filterDesc.length > 0 ? `  |  Additional Filters: ${filterDesc.join(", ")}` : "";

  sheets.forEach((sheet) => {
    const { sheetName, title, data } = sheet;
    

    const worksheet = XLSX.utils.aoa_to_sheet([]);


    const headerRows = [
      [title || sheetName], 
      [`Period: ${periodStr}${additionalFilters}`], 
      [], 
    ];
    XLSX.utils.sheet_add_aoa(worksheet, headerRows, { origin: "A1" });


    if (worksheet["A1"]) {
      worksheet["A1"].s = { font: { bold: true, sz: 14 } };
    }

    
    if (data && data.length > 0) {
      XLSX.utils.sheet_add_json(worksheet, data, { origin: "A4" });

    
      const range = XLSX.utils.decode_range(worksheet["!ref"]);
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const cellAddress = XLSX.utils.encode_cell({ c: C, r: 3 }); 
        if (worksheet[cellAddress]) {
          worksheet[cellAddress].s = {
            font: { bold: true },
            fill: { fgColor: { rgb: "F3F4F6" } }, 
            border: {
              bottom: { style: "thin", color: { rgb: "D1D5DB" } },
              top: { style: "thin", color: { rgb: "D1D5DB" } },
            }
          };
        }
      }


      const keys = Object.keys(data[0]);
      const wscols = keys.map((key) => {
        const maxContentLength = data.reduce((max, row) => {
          const content = row[key] ? row[key].toString() : "";
          return Math.max(max, content.length);
        }, key.length);
        return { wch: Math.min(maxContentLength + 2, 50) }; 
      });
      worksheet["!cols"] = wscols;
    }


    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  });


  XLSX.writeFile(workbook, fileName);
};
