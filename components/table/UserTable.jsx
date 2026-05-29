"use client";
import { useUserFetch, useUser } from "@/hooks/useUser";
import { IconEditCircle, IconLoader } from "@tabler/icons-react";
import RegisterUserForm from "../form/RegisterUserForm";
import StatusBadge from "../ui/statusBadge";

export default function UserTable() {
  const { users, isFetching } = useUserFetch();
  const { handleUpdate, openForm, closeForm, isFormOpen, selectedUser, isLoading } = useUser();

  return (
    <>
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 dark:border-zinc-700 mb-16">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-250">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-6 font-medium">Full Name</th>
                <th className="py-6 px-4 font-medium">Username</th>
                <th className="py-6 px-4 font-medium">Role</th>
                <th className="py-6 px-4 font-medium">City</th>
                <th className="py-6 px-4 font-medium text-center">Status</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {isFetching ? (
                <tr>
                  <td colSpan="6" className="text-center py-16">
                    <div className="flex justify-center">
                      <IconLoader className="animate-spin text-zinc-400" size={28} />
                    </div>
                  </td>
                </tr>
              ) : !users || users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-zinc-500">No users found.</td>
                </tr>
              ) : (
                users.map((u, index) => (
                  <tr key={u.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50`}>
                    <td className="py-3 px-6 font-medium">{u.full_name}</td>
                    <td className="py-3 px-4">{u.uname}</td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">{u.city}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex justify-center">
                        <StatusBadge config={{ label: u.isActive ? "Active" : "Inactive", color: u.isActive ? "emerald" : "rose" }} />
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <button 
                        onClick={() => openForm(u)} 
                        className="py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer w-max"
                      >
                        <IconEditCircle size={16} />
                        Update
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}
      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <RegisterUserForm className="h-full overflow-y-auto" onClick={closeForm} mode={selectedUser ? "update" : "create"} user={selectedUser} handleUpdate={handleUpdate} isLoading={isLoading} />
      </div>

    </>
  );
}