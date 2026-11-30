import z from "@/src/Config/zod";
import { Claims } from "next-firebase-auth-edge/auth/claims";
import { UserInfo } from "firebase/auth";
import { passwordError } from "../Utils/messages";

const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/,
);

const passwordValidation = new RegExp(
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
);

const password = z.string().refine((value) => passwordValidation.test(value), {
  error: passwordError,
});

const role = z.enum(["admin", "member", "super-admin"]);

export const loginSchema = z.object({
  email: z.email({ message: "Adresse email invalide" }),
  password: z.string(),
});

export type LoginTypeForm = z.infer<typeof loginSchema>;

export const createUserSchema = z
  .object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    phoneNumber: z
      .string()
      .regex(phoneRegex, {
        message: "Le numéro de téléphone est invalide",
      })
      .optional(),
    role,
    postName: z.string().optional(),
    email: z.email(),
    password,
    passwordConfirmation: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    error: "Les mots de passe ne correspondent pas",
    path: ["passwordConfirmation"],
  });

export type CreateUserInput = z.infer<typeof createUserSchema>;

export interface User extends UserInfo {
  customClaims: Claims;
}

export type UserProfile = {
  uid: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  role: "admin" | "member" | "super-admin";
  postName: string;
  createdAt?: string | null;
  updatedAt?: string | null;
};

const optionalPassword = z.string().optional().or(z.literal(""));

export const updateUserSchema = z
  .object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    phoneNumber: z.string().regex(phoneRegex).optional(),
    role,
    postName: z.string().optional(),
    email: z.email(),
    password: optionalPassword,
    passwordConfirmation: z.string().optional(),
  })
  .refine(
    (data) => !data.password || data.password === data.passwordConfirmation,
    {
      error: "Les mots de passe ne correspondent pas",
      path: ["passwordConfirmation"],
    },
  );

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

export type AuthenticatedUser = {
  uid: string;
  email: string;
  role: "admin" | "member" | "super-admin";
};

export type UserFormInput = CreateUserInput | UpdateUserInput;