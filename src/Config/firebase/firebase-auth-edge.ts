import { TokenSet } from "next-firebase-auth-edge/auth";

export const serverConfig = {
  useSecureCookies: process.env.USE_SECURE_COOKIES === "true",
  firebaseApiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
  serviceAccount: process.env.FIREBASE_ADMIN_SECRET_KEY
    ? {
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL!,
        privateKey: process.env.FIREBASE_ADMIN_SECRET_KEY.replace(
          /\\n/g,
          "\n",
        )!,
      }
    : undefined,
};

export const authConfig = {
  apiKey: serverConfig.firebaseApiKey,
  cookieName: "AuthToken",
  cookieSignatureKeys: [
    process.env.AUTH_COOKIE_SIGNATURE_KEY_CURRENT!,
    process.env.AUTH_COOKIE_SIGNATURE_KEY_PREVIOUS!,
  ],
  cookieSerializeOptions: {
    path: "/",
    httpOnly: true,
    secure: serverConfig.useSecureCookies,
    sameSite: "lax" as const,
    maxAge: 12 * 60 * 60 * 24,
  },
  serviceAccount: serverConfig.serviceAccount,
  enableMultipleCookies: true,
  enableCustomToken: true,
  enableTokenRefreshOnExpiredKidHeader: true,
  debug: false,
  getMetadata: async (tokens: TokenSet) => {
    return { uid: tokens.decodedIdToken.uid, timestamp: new Date().getTime() };
  },
  dynamicCustomClaimsKeys: ["role"],
};
