import { PurchaseOrderStatus, ReasonUsed, RoleUser } from "@prisma/client";
import z, { ZodType } from "zod";

export class UseValidation {
    static readonly USER_REGISTER: ZodType = z.object({
        uname: z.string(),
        full_name: z.string().
            refine((value) => /^[a-zA-Z]+[-'s]?[a-zA-Z ]+$/.test(value ?? ""), 'Fullname should contain only alphabets')
            .min(2, 'Atleast full name have 2 alphabet'),
        city: z.string(),
        password: z.string().min(8),
        role: z.enum(Object.values(RoleUser) as [RoleUser, ...RoleUser[]])
    })

    static readonly USER_LOGIN: ZodType = z.object({
        uname: z.string(),
        password: z.string().min(8)
    })

    static readonly USER_UPDATE: ZodType = z.object({
        uname: z.string().optional(),
        full_name: z.string().optional(),
        city: z.string().optional(),
        password: z.string().min(8).optional(),
        role: z.enum(Object.values(RoleUser) as [RoleUser, ...RoleUser[]]).optional()
    })

    static readonly WAREHOUSE_REGISTER: ZodType = z.object({
        name: z.string(),
        city: z.string(),
        description: z.string(),
        postal_code: z.string(),
        address: z.string()
    })

    static readonly WAREHOUSE_UPDATE: ZodType = z.object({
        name: z.string().optional(),
        city: z.string().optional(),
        description: z.string().optional(),
        postal_code: z.string().optional(),
        address: z.string().optional()
    })

    static readonly SUPPLIER_REGISTER: ZodType = z.object({
        name: z.string(),
        city: z.string(),
        postal_code: z.string(),
        address: z.string()
    })

    static readonly SUPPLIER_UPDATE: ZodType = z.object({
        name: z.string().optional(),
        city: z.string().optional(),
        postal_code: z.string().optional(),
        address: z.string().optional()
    })

    static readonly ITEM_REGISTER: ZodType = z.object({
        sku: z.string(),
        item_name: z.string(),
        item_brand: z.string(),
        category_id: z.number().min(1),
        uom: z.string(),
        begin_stock: z.number().min(1),
        warehouse_ids: z.array(
            z.number().int().min(1)
        ).min(1, 'At least assign to one warehouse')
    })

    static readonly ITEM_UPDATE: ZodType = z.object({
        sku: z.string().optional(),
        item_name: z.string().optional(),
        item_brand: z.string().optional(),
        category_id: z.number().min(1).optional(),
        uom: z.string().optional(),
        warehouse_ids: z.array(
            z.number().int().min(1)
        ).optional()
    })

    static readonly ITEM_USED: ZodType = z.object({
        item_id: z.number().min(1),
        warehouse_id: z.number().min(1),
        qty: z.number().min(1),
        remarks: z.string().min(5),
        reason: z.enum(Object.values(ReasonUsed) as [ReasonUsed, ...ReasonUsed[]])
    })

    static readonly CATEGORY_REGISTER: ZodType = z.object({
        category_name: z.string(),
        description: z.string()
    })

    static readonly CATEGORY_UPDATE: ZodType = z.object({
        category_name: z.string().optional(),
        description: z.string().optional()
    })

    static readonly PURCHASE_ORDER_REGISTER: ZodType = z.object({
        warehouse_id: z.number().int().positive().min(1),
        supplier_id: z.number().int().positive().min(1),
        remarks: z.string(),
        order_details: z.array(
            z.object({
                item_id: z.number().int().positive().min(1),
                qty: z.number().int().positive().min(1)
            })
        ).min(1, 'At least one item to create PO')
    })

    static readonly RECEIVE_ITEM_REGISTER: ZodType = z.object({
        purchase_order_id: z.number().min(1),
        receive_date: z.coerce.date(),
        remarks: z.string(),
        items: z.array(
            z.object({
                item_id: z.number().int().positive().min(1),
                receive_qty: z.number().int().positive().min(1),
                remarks: z.string()
            })
        ).min(1, 'At least one item to create PO')
    })

    static readonly REPORT_PO_QUERY: ZodType = z.object({
        from_date: z.coerce.date(),
        to_date: z.coerce.date(),
        warehouse_ids: z.array(
            z.number().int().min(1)
        ).optional(),
        item_ids: z.array(
            z.number().int().min(1)
        ).optional(),
        status: z.array(
            z.enum(Object.values(PurchaseOrderStatus) as [PurchaseOrderStatus, ...PurchaseOrderStatus[]])
        ).optional(),
    })

    static readonly REPORT_RI_QUERY: ZodType = z.object({
        from_date: z.coerce.date(),
        to_date: z.coerce.date(),
        warehouse_ids: z.array(
            z.number().int().min(1)
        ).optional(),
        item_ids: z.array(
            z.number().int().min(1)
        ).optional(),
        supplier_ids: z.array(
            z.number().int().min(1)
        ).optional(),
    })
}