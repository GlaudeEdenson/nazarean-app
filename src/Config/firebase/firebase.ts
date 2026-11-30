import { getApp, getApps, initializeApp } from "firebase/app";
import {
  Auth,
  getAuth,
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { clientConfig } from "./firebase-client";

export const getFirebaseApp = () => {
  if (getApps().length) {
    return getApp();
  }
  return initializeApp(clientConfig);
};

const globalForAuth = globalThis as unknown as { __firebaseAuth?: Auth };

export function getFirebaseAuth(): Auth {
  if (globalForAuth.__firebaseAuth) return globalForAuth.__firebaseAuth;

  const app = getFirebaseApp();

  if (typeof window === "undefined") {
    globalForAuth.__firebaseAuth = getAuth(app);
    return globalForAuth.__firebaseAuth;
  }

  let auth: Auth;
  try {
    auth = initializeAuth(app, {
      persistence: [indexedDBLocalPersistence, browserLocalPersistence],
    });
  } catch {
    auth = getAuth(app);
  }

  globalForAuth.__firebaseAuth = auth;
  return auth;
}
