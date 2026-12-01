"use client";
import { useState, useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  CreateUserInput,
  createUserSchema,
  UpdateUserInput,
  updateUserSchema,
  UserFormInput,
} from "@/src/Type/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import EmailField from "../../../Fields/EmailField";
import TextField from "../../../Fields/TextField";
import PasswordField from "../../../Fields/PasswordField";
import SelectField from "../../../Fields/SelectField";
import PrimaryButton from "../../../Button/PrimaryButton";
import toast from "react-hot-toast";
import { useUserStore } from "@/src/Store/useUserStore";
import { createUser, updateUser } from "@/app/Auth/user";
import SecondaryButon from "@/src/Component/Button/SecondaryButon";

function CreateUserForm() {
  const { selectedUser, resetSelectedUser, setSelectedUser } = useUserStore();
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<UserFormInput>({
    resolver: zodResolver(selectedUser ? updateUserSchema : createUserSchema),
  });

  useEffect(() => {
    if (selectedUser) {
      setValue("firstname", selectedUser.firstname);
      setValue("lastname", selectedUser.lastname);
      setValue("email", selectedUser.email);
      setValue("phoneNumber", selectedUser.phone);
      setValue("postName", selectedUser.postName);
      setValue("role", selectedUser.role);
    } else {
      reset();
    }
  }, [selectedUser, setValue]);
  const handleReset = () => {
    if (selectedUser) {
      resetSelectedUser();
      reset();
    }
  };

  const onSubmit: SubmitHandler<UserFormInput> = async (data) => {
    try {
      if (selectedUser) {
        const result = await updateUser(
          selectedUser.uid,
          data as UpdateUserInput,
        );
        if (!result.success) {
          toast.error(result.message);
          setSelectedUser(null);
          return;
        } else {
          toast.success("Utilisateur modifié avec succès !");
          reset();
        }
      } else {
        const result = await createUser(data as CreateUserInput);
        if (result.success) {
          toast.success(result.message);
          reset();
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Erreur de connexion");
    }
  };

  const roleOptions = [
    { value: "member", label: "Membre" },
    { value: "admin", label: "Admin" },
  ];

  return (
    <div className="p-4 bg-base-200/20 backdrop-blur-[15px] border-base-300 rounded-box w-full border">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-2 items-baseline">
          <TextField
            label="Prénom"
            type="text"
            placeholder="Entrez le prénom"
            {...register("firstname")}
            error={errors.firstname?.message}
          />
          <TextField
            label="Nom"
            type="text"
            placeholder="Entrez le nom"
            {...register("lastname")}
            error={errors.lastname?.message}
          />
        </div>
        <TextField
          label="Poste"
          type="text"
          placeholder="Entrez le nom du poste  ex : Musicien, président, chantre..."
          {...register("postName")}
          error={errors.postName?.message}
        />
        <TextField
          type="tel"
          label="Téléphone"
          placeholder="Entrez le numéro de téléphone"
          {...register("phoneNumber")}
          error={errors.phoneNumber?.message}
        />
        <SelectField
          label="Rôle"
          options={roleOptions}
          desc="Le rôle admin est réservé aux membres du comité"
          {...register("role")}
          error={errors.role?.message}
        />
        <EmailField
          label="Adresse e-mail"
          placeholder="Entrez l'adresse e-mail"
          {...register("email")}
          error={errors.email?.message}
        />
        <div className="flex gap-2 items-baseline">
          <PasswordField
            label="Mot de passe"
            placeholder="Entrez le mot de passe"
            {...register("password")}
            error={errors.password?.message}
          />
          <PasswordField
            label="Confirmer le mot de passe"
            placeholder="Confirmez le mot de passe"
            {...register("passwordConfirmation")}
            error={errors.passwordConfirmation?.message}
          />
        </div>
        {error && <p className="text-error">{error}</p>}
        <PrimaryButton
          text="Enregistrer"
          type="submit"
          loading={isSubmitting}
        />
        {selectedUser && (
          <SecondaryButon
            type="button"
            onclick={handleReset}
            text="Réinitialiser"
          />
        )}
      </form>
    </div>
  );
}

export default CreateUserForm;
