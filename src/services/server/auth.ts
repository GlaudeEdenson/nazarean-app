import "server-only";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { getTokens, type Tokens } from "next-firebase-auth-edge";
import { filterStandardClaims } from "next-firebase-auth-edge/auth/claims";
import { authConfig } from "@/src/Config/firebase/firebase-auth-edge";
import type { User } from "@/src/Type/auth";

export function getUserInfoFromTokens({ decodedToken }: Tokens): User {
  const {
    uid,
    email,
    picture: photoURL,
    phone_number: phoneNumber,
    name: displayName,
    source_sign_in_provider: signInProvider,
  } = decodedToken;

  return {
    uid,
    email: email ?? null,
    displayName: displayName ?? null,
    photoURL: photoURL ?? null,
    phoneNumber: phoneNumber ?? null,
    providerId: signInProvider,
    customClaims: filterStandardClaims(decodedToken),
  };
}

export async function getUserTokens() {
  await connection();

  return getTokens(await cookies(), {
    apiKey: authConfig.apiKey,
    cookieName: authConfig.cookieName,
    cookieSignatureKeys: authConfig.cookieSignatureKeys,
    serviceAccount: authConfig.serviceAccount,
  });
}
