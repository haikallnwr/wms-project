"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useUser } from "@/hooks/useUser";
import RegisterUserForm from "@/components/form/RegisterUserForm";
import UserDetail from "@/components/UserDetail";
import UserTable from "@/components/table/UserTable";

export default function UserManagement() {
  const { isFormOpen, closeForm, openForm, openDetailUser, closeDetailUser, handleCreate, handleUpdate, isLoading, selectedUser, seeDetail } = useUser();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">User Management</h1>
          <p className="text-md">Manage all users</p>
        </div>
        <Link href="" onClick={(e) => { e.preventDefault(); onClickCreate(); }} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium rounded-lg hover:bg-sky-800 transition-colors duration-200">
          <span>
            <IconPlus size={16} />
          </span>
          Register User
        </Link>
      </div>

      <UserTable />

      {/* Form modal */}
      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <RegisterUserForm className="h-full overflow-y-auto" onClick={closeForm} mode={selectedUser ? "update" : "create"} user={selectedUser} handleCreate={handleCreate} handleUpdate={handleUpdate} isLoading={isLoading} />
      </div>

      {seeDetail && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${seeDetail ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <UserDetail className="h-full overflow-y-auto" onClick={closeDetailUser} user={selectedUser} />
      </div>
    </div>
  );
}
