

const STATUS_MAP = {
  purchaseOrder: {
    CREATED: { label: "Created", color: "sky" },
    PROCESSED: { label: "Processed", color: "amber" },
    PARTIAL_RECEIVED: { label: "Partial Received", color: "violet" },
    COMPLETED: { label: "Completed", color: "emerald" },
    CLOSED: { label: "Closed", color: "rose" },
  },

  usedItem: {
    PENGGUNAAN: { label: "Item Usage", color: "orange" },
    PENAMBAHAN: { label: "Stock Addition", color: "emerald" },
    HUMAN_ERROR_PLUS: { label: "Human Error Plus", color: "amber" },
    HUMAN_ERROR_MINUS: { label: "Human Error Minus", color: "rose" },
    RECEIVED_ITEM: { label: "Received Item", color: "teal" },
  },
};


export function getStatusConfig(type, statusKey) {
  return STATUS_MAP[type]?.[statusKey] ?? { label: statusKey, color: "zinc" };
}
