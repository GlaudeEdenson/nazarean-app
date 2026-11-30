import { adminDb } from "@/src/Config/firebase/firebase-admin";

export const attendanceTrackingAdminRef =
  adminDb.collection("attendanceTracking");
