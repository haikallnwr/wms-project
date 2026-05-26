import { IconX, IconUserCircle } from "@tabler/icons-react";

export default function UserDetail({ className, onClick, user }) {
  if (!user) return null;

  return (
    <div className="overflow-x-hidden">
      <div className={`relative bg-zinc-100 dark:bg-zinc-800 px-6 lg:px-16 py-12 ${className}`}>
        <button 
          className="absolute top-8 right-8 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors" 
          onClick={onClick}
        >
          <IconX />
        </button>

        <h1 className="text-zinc-700 dark:text-zinc-200 text-xl font-medium">User Detail</h1>
        <hr className="my-6 border-zinc-400 dark:border-zinc-700" />

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 p-6 border bg-zinc-50 dark:bg-zinc-900/30 border-zinc-300 dark:border-zinc-600 rounded-xl">
            <div className="flex items-center gap-4">
              <IconUserCircle className="text-white p-1 bg-sky-700 rounded-lg" size={36} />
              <p className="text-xl text-zinc-700 dark:text-zinc-200 font-medium">{user.full_name}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">
                  Username
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{user.uname}</p>
              </div>
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">
                  Role
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">
                  <span className="inline-block font-mono text-xs bg-sky-100 dark:bg-sky-900/50 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 px-2 py-1 rounded">
                    {user.role}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">
                  City
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">{user.city}</p>
              </div>
             <div>
  <p className="text-sm text-zinc-700 dark:text-zinc-200 font-medium uppercase tracking-wide mb-2 border-l-4 border-sky-700 pl-2">
    Status
  </p>
  <p className="text-sm text-zinc-500 dark:text-zinc-400 ml-3">
    <span
      className={`inline-block font-mono text-xs px-2 py-1 rounded border ${
        user.isActive === true
          ? "bg-emerald-100 dark:bg-emerald-900/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
          : "bg-red-100 dark:bg-red-900/50 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
      }`}
    >
      {user.isActive === true ? "Active" : "Inactive"}
    </span>
  </p>
</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}