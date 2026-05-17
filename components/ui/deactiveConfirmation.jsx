export default function DeactivateConfirmation({ title, message, onCancel, onDeactivate }) {
  return (
    <div className="max-w-80 bg-white dark:bg-zinc-800 p-8 rounded-xl shadow-md flex flex-col gap-4">
      <h1 className="text-zinc-700">{title}</h1>
      <hr />
      <p className="text-sm">{message}</p>
      <div className="flex items-center justify-between gap-2 text-sm">
        <button onClick={onCancel} className="px-4 py-2  rounded-lg w-full border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all cursor-pointer">
          Cancel
        </button>
        <button onClick={onDeactivate} className="px-4 py-2 border bg-red-700 hover:bg-red-800 rounded-lg w-full text-white transition-all cursor-pointer">
          Deactivate
        </button>
      </div>
    </div>
  );
}
