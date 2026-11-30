"use client";
import { useAuth } from "@/src/Context/AuthContext";
import useGetUsers from "@/src/hooks/userGetUsers";
import CreateUserForm from "../Users/UserForm";
import UserTable from "../Users/UsersTable";

function UserView() {
  const { user } = useAuth();
  const { users, loading, error } = useGetUsers();
  return (
    <div className="md:max-w-300 max-w-full mx-auto flex flex-col mt-5">
      <h1 className="text-[25px] font-bold mb-4">Gestion des utilisateurs</h1>
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <div className="w-full md:w-[35%]">
          <h2 className="text-[20px] mb-2">
            Créer un utilisateur
          </h2>
          <CreateUserForm />
        </div>
        <div className="w-full md:w-[65%]">
          <h2 className="text-[20px] mb-2">
            Liste des utilisateurs
          </h2>
          {user ? (
            <UserTable users={users} error={error} loading={loading} />
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
}

export default UserView;
