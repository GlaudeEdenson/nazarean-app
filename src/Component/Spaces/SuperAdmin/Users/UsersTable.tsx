import { deleteUser } from "@/app/Auth/user";
import { useUserStore } from "@/src/Store/useUserStore";
import Table from "@/src/Component/Table/Table";
import { UserProfile } from "@/src/Type/auth";
import toast from "react-hot-toast";

interface props {
  users: UserProfile[];
  error: string;
  loading: boolean;
}

function UserTable({ users, loading }: props) {
  const head = ["Nom", "Tel", "Email", "Role", "Poste"];
  const { setSelectedUser } = useUserStore();

  const handleEditUser = (user: UserProfile) => {
    setSelectedUser(user);
  };

  const handleDeleteUser = async (userId: string) => {
    const result = await deleteUser(userId);
    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Table<UserProfile>
      headeContent={head}
      row={users}
      renderRow={(item) => [
        item.firstname,
        item.phone,
        item.email,
        `${item.role === "member" ? "Membre" : item.role === "admin" ? "Admin" : item.role === "super-admin" ? "Super Admin" : ""}`,
        item.postName,
      ]}
      editData={handleEditUser}
      deleteData={(item) => handleDeleteUser(item.uid)}
      actions
      loading={loading}
    />
  );
}

export default UserTable;
