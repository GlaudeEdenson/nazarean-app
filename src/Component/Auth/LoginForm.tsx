"use client";
import { FirebaseError } from "firebase/app";
import EmailField from "../Fields/EmailField";
import PasswordField from "../Fields/PasswordField";
import { loginAction } from "@/app/Auth/action";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseAuth } from "@/src/Config/firebase/firebase";
import { useState } from "react";
import { loginSchema, LoginTypeForm } from "@/src/Type/auth";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import PrimaryButton from "../Button/PrimaryButton";
import { SecurityIcon } from "@/src/Lib/icons";

function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginTypeForm>({ resolver: zodResolver(loginSchema) });
  const [error, setError] = useState("");

  const onSubmit: SubmitHandler<LoginTypeForm> = async (data) => {
    setError("");

    try {
      const credential = await signInWithEmailAndPassword(
        getFirebaseAuth(),
        data.email,
        data.password,
      );

      const tokenResult = await credential.user.getIdTokenResult(true);
      const role = tokenResult.claims.role as string | undefined;

      const result = await loginAction(tokenResult.token);

      if (!result.success) {
        setError(result.error || "Erreur de connexion");
        return;
      }

      toast.success("Vous êtes connecté");

      switch (role) {
        case "super-admin":
          router.replace("/super-admin");
          break;
        case "admin":
          router.replace("/admin");
          break;
        case "member":
          router.replace("/members");
          break;
        default:
          setError("Aucun rôle associé à ce compte");
      }
    } catch (e) {
      if (e instanceof FirebaseError) {
        setError("Email ou mot de passe incorrect");
        return;
      }
      setError("Erreur de connexion");
    }
  };

  return (
    <div className="lg:min-w-100 lg:max-w-100 w-full bg-base-200/50 backdrop-blur-[10px] shadow-2xl p-5 rounded-2xl flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-center mb-4">Connexion</h1>
      <form
        className="flex flex-col gap-2 w-full"
        onSubmit={handleSubmit(onSubmit)}
      >
        <EmailField
          label="Email"
          placeholder="Entrer votre adresse email"
          {...register("email")}
          error={errors.email?.message}
          className="backdrop-blur-[5px]! bg-transparent! text-black! "
        />
        <PasswordField
          label="Mot de passe"
          placeholder="Entrer votre mot de passe"
          {...register("password")}
          error={errors.password?.message}
          className="backdrop-blur-[5px]! bg-transparent! text-black!"
        />
        <PrimaryButton
          text="Connecter"
          type="submit"
          className="mt-2"
          loading={isSubmitting}
        />
        {error && <p className="text-error">{error}</p>}
      </form>
    </div>
  );
}

export default LoginForm;
