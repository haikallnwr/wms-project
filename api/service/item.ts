import { prisma } from "../lib/prisma";
import { Validation } from "../lib/validation";
import { UseValidation } from "../middleware/validation";
import { ItemRegister, ItemResponse, toItemResponse } from "../model/item";

export class ItemService {
    static async itemRegister(request: ItemRegister): Promise<ItemResponse> {
        const itemValidate = Validation.validate(UseValidation.ITEM_REGISTER, request) as ItemRegister
        const result = await prisma.items.create({
            data: {
                sku: itemValidate.sku,
                begin_stock: itemValidate.begin_stock,
                current_stock: itemValidate.begin_stock,
                category_id: itemValidate.category_id,
                item_brand: itemValidate.item_brand,
                item_name: itemValidate.item_name,
                uom: itemValidate.uom
            },
            include: {
                category: true
            }
        })

        return toItemResponse(result)
    }
}