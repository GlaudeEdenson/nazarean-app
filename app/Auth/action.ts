"use server";
import { redirect } from "next/navigation";

import { authConfig } from "@/src/Config/firebase/firebase-auth-edge";
import {
  refreshCookiesWithIdToken,
  removeServerCookies,
} from "next-firebase-auth-edge/next/cookies";
import { cookies, headers } from "next/headers";

export async function loginAction(idToken: string) {
  try {
    await refreshCookiesWithIdToken(
      idToken,
      await headers(),
      await cookies(),
      authConfig,
    );

    return { success: true };
  } catch {
    return { success: false, error: "Session invalide" };
  }
}

export async function logoutAction() {
  console.log("DEBUG-NODE", process.version);
  removeServerCookies(await cookies(), authConfig);
  redirect("/");
}
