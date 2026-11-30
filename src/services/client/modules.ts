import { database } from "@/src/Config/firebase/firebase-client";
import { collection, query, orderBy } from "firebase/firestore";

export const attendanceTrackingCollectionRef = collection(
  database,
  "attendanceTracking",
);

export const attendanceTrackingQuery = query(
  attendanceTrackingCollectionRef,
  orderBy("createdAt", "asc"),
);
