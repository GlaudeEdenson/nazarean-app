import { cookies } from "next/headers";
import { getTokens } from "next-firebase-auth-edge/next/tokens";
import { authConfig } from "../Config/firebase/firebase-auth-edge";

type Role = "super-admin" | "admin" | "member";

export async function requireRole(allowedRoles: Role[]) {
  const tokens = await getTokens(await cookies(), authConfig);

  if (!tokens) {
    throw new Error("Utilisateur non connecté");
  }

  const role = tokens.decodedToken.role as Role | undefined;

  if (!role || !allowedRoles.includes(role)) {
    throw new Error("Vous n'avez pas les permissions nécessaires");
  }

  return {
    uid: tokens.decodedToken.uid,
    email: tokens.decodedToken.email,
    role,
  };
}
