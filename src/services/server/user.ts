import { adminDb } from "@/src/Config/firebase/firebase-admin";


export const userAdminRef = adminDb.collection("users");
