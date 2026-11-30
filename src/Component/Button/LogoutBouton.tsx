"use client";
import { redirect } from "next/navigation";
import toast from "react-hot-toast";
import { LogoutIcon } from "@/src/Lib/icons";
import { logoutAction } from "@/app/Auth/action";
import Confirm from "../Modal/Confirm";

function LogoutBouton() {
  const handleLogout = async () => {
    const result = await logoutAction();
    if (result.success) {
      toast.success("Vous êtes déconnecté");
      redirect("/");
    }
  };

  return (
    <Confirm
      tile={"Vous allez être déconnecté"}
      message={"Êtes-vous sûr de vouloir vous déconnecter ?"}
      confirmText={"Déconnecter"}
      cancelText={"Annuler"}
      onConfirm={handleLogout}
      onCancel={() => {}}
    >
      <button className="w-full bg-error p-2 text-white rounded-box shadow cursor-pointer flex items-center justify-center">
        <LogoutIcon style="size-4.5!" />
      </button>
    </Confirm>
  );
}

export default LogoutBouton;
