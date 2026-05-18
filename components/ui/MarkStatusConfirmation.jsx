export default function MarkStatusConfirmation({ title, message, onCancel, onConfirm, confirmLabel = "Confirm", variant = "amber" }) {
  const variantStyles = {
    amber: "bg-amber-600 hover:bg-amber-700",
    rose: "bg-rose-700 hover:bg-rose-800",
  };

  return (
    <div className="max-w-90 bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-md flex flex-col gap-4">
      <h1 className="text-zinc-700 dark:text-zinc-200">{title}</h1>
      <hr className="border-zinc-200 dark:border-zinc-700" />
      <p className="text-sm">{message}</p>
      <div className="flex items-center justify-between gap-2 text-sm">
        <button onClick={onCancel} className="px-4 py-2 rounded-lg w-full border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer">
          Cancel
        </button>
        <button onClick={onConfirm} className={`px-4 py-2 border ${variantStyles[variant] || variantStyles.amber} rounded-lg w-full text-white transition-all cursor-pointer`}>
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
