import { create } from "zustand";
import { UserProfile } from "../Type/auth";

type UserStore = {
  selectedUser: UserProfile | null;
  setSelectedUser: (user: UserProfile | null) => void;
  resetSelectedUser: () => void;
};

export const useUserStore = create<UserStore>((set) => ({
  selectedUser: null,
  setSelectedUser: (user) =>
    set({
      selectedUser: user,
    }),
  resetSelectedUser: () =>
    set({
      selectedUser: null,
    }),
}));
