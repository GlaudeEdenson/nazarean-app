import { database } from "@/src/Config/firebase/firebase-client";
import { collection, query } from "firebase/firestore";

export const usersCollectionRef = collection(database, "users");

export const usersQuery = query(usersCollectionRef);
