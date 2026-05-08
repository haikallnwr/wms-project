export default function Input({ label, error, type = "text", ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-700">{label}</label>

      <input
        type={type}
        className={`
          text-sm text-zinc-700 w-full rounded-lg border  px-3 py-2 outline-none
           focus:border-emerald-700 
          ${error ? "border-red-500" : "border-zinc-400"}
        `}
        {...props}
      />

      {error && <p className="text-sm text-red-500 text-end">{error}</p>}
    </div>
  );
}
