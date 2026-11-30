import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authMiddleware, redirectToLogin } from "next-firebase-auth-edge";
import { authConfig } from "./src/Config/firebase/firebase-auth-edge";

const PRIVATE_PATHS = ["/admin", "/members", "/super-admin"];
const PUBLIC_PATHS = ["/", "/register", "/login", "/reset-password"];

const ROLE_ROUTES = {
  "super-admin": ["/super-admin"],
  admin: ["/admin"],
  member: ["/members"],
} as const;

export async function proxy(request: NextRequest) {
  return authMiddleware(request, {
    loginPath: "/api/login",
    logoutPath: "/api/logout",
    refreshTokenPath: "/api/refresh-token",
    debug: authConfig.debug,
    enableMultipleCookies: authConfig.enableMultipleCookies,
    enableCustomToken: authConfig.enableCustomToken,
    apiKey: authConfig.apiKey,
    cookieName: authConfig.cookieName,
    cookieSerializeOptions: authConfig.cookieSerializeOptions,
    cookieSignatureKeys: authConfig.cookieSignatureKeys,
    serviceAccount: authConfig.serviceAccount,
    enableTokenRefreshOnExpiredKidHeader:
      authConfig.enableTokenRefreshOnExpiredKidHeader,
    dynamicCustomClaimsKeys: authConfig.dynamicCustomClaimsKeys,
    handleValidToken: async ({ decodedToken }, headers) => {
      const pathname = request.nextUrl.pathname;
      const role = decodedToken.role as "super-admin" | "admin" | "member";

      if (PUBLIC_PATHS.includes(pathname)) {
        return NextResponse.redirect(
          new URL(ROLE_ROUTES[role][0], request.url),
        );
      }
      const allowedPrefix = ROLE_ROUTES[role][0];
      if (!pathname.startsWith(allowedPrefix) && pathname !== "/") {
        return NextResponse.redirect(new URL(allowedPrefix, request.url));
      }

      return NextResponse.next({
        request: {
          headers,
        },
      });
    },
    handleInvalidToken: async (_reason) => {
      return redirectToLogin(request, {
        path: "/login",
        privatePaths: PRIVATE_PATHS,
      });
    },
    handleError: async (error) => {
      console.error("Unhandled authentication error", { error });

      return redirectToLogin(request, {
        path: "/login",
        privatePaths: PRIVATE_PATHS,
      });
    },
    getMetadata: authConfig.getMetadata,
  });
}

export const config = {
  matcher: [
    "/",
    "/((?!_next|favicon.ico|__/auth|__/firebase|api|.*\\.).*)",
    // Middleware api routes
    "/api/login",
    "/api/logout",
    "/api/refresh-token",
    // App api routes
    "/api/custom-claims",
    "/api/user-counters",
  ],
};
