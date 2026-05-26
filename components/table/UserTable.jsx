"use client";
import { useUserFetch, useUser } from "@/hooks/useUser";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconEditCircle, IconEyeSearch } from "@tabler/icons-react";
import RegisterUserForm from "../form/RegisterUserForm";
import UserDetail from "../UserDetail";

export default function UserTable() {
  const { users, isFetching } = useUserFetch();
  const { handleUpdate, openForm, closeForm, isFormOpen, selectedUser, isLoading, seeDetail, openDetailUser, closeDetailUser } = useUser();
  const [activeAction, setActiveAction] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveAction(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
                  <td colSpan="6" className="text-center py-8 text-zinc-500">Loading users...</td>
                </tr>
              ) : users?.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-zinc-500">No users found.</td>
                </tr>
              ) : (
                users?.map((u, index) => (
                  <tr key={u.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50`}>
                    <td className="py-3 px-6 font-medium text-zinc-800 dark:text-zinc-200">{u.full_name}</td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-400">{u.uname}</td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-400">{u.city}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${u.isActive ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-red-500"}`}></span>
                    </td>
                    <td className={`py-3 px-4 relative`} ref={activeAction === u.id ? dropdownRef : null}>
                      <button 
                        onClick={() => setActiveAction(activeAction === u.id ? null : u.id)} 
                        className="py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer"
                      >
                        Action
                        <IconChevronDown size={12} />
                      </button>

                      <ul
                        className={`absolute ${index === users.length - 1 || index === users.length - 2 ? "bottom-11 origin-bottom" : "origin-top"} right-7 w-max rounded-md mt-1 border border-zinc-400/25 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === u.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}
                      >
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openDetailUser(u);
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconEyeSearch size={16} />
                            See Detail
                          </button>
                        </li>
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openForm(u);
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconEditCircle size={16} />
                            Update
                          </button>
                        </li>
                      </ul>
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
      <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${seeDetail ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
        <UserDetail className="h-screen overflow-y-auto" onClick={closeDetailUser} user={selectedUser} />
      </div>
    </>
  );
}