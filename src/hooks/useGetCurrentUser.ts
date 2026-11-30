import { useEffect, useState } from "react";
import { UserProfile } from "@/src/Type/auth";
import { getCurrentUser } from "@/app/Auth/user";

export default function useGetCurrentUser() {
  const [currentUser, setCurrentUserUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const currentUser = await getCurrentUser();
        setCurrentUserUser(currentUser);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  return { currentUser, loading };
}
