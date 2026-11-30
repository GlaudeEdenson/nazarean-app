import { useEffect, useState } from "react";
import { AttendanceTracking } from "@/src/Type/modules";
import { onSnapshot } from "firebase/firestore";
import { attendanceTrackingQuery } from "../services/client/modules";

interface Options {
  waitForUserId?: boolean;
}

export default function useGetAttendanceTracking(
  userId?: string,
  options: Options = {},
) {
  const { waitForUserId = true } = options;

  const [atendanceTracking, setAtendanceTracking] = useState<AttendanceTracking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (waitForUserId && !userId) {
      return;
    }

    setLoading(true);
    setError("");

    const unsubscribe = onSnapshot(
      attendanceTrackingQuery,
      (querySnapshot) => {
        const atendanceTrackingData = querySnapshot.docs.map((doc) => {
          const data = doc.data() as Omit<AttendanceTracking, "uid">;
          return {
            uid: doc.id,
            ...data,
          };
        });

        const result = userId
          ? atendanceTrackingData.filter((data) => data.userId === userId)
          : atendanceTrackingData;

        setAtendanceTracking(result);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [userId, waitForUserId]);

  return { atendanceTracking, loading, error };
}