import { createContext, useContext } from "react";
import { User } from "../Type/auth";

export interface Metadata {
  uid: string;
  timestamp: number;
}

export interface AuthContextValue {
  user: User | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
});

export const useAuth = () => useContext(AuthContext);
