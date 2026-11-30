"use server";
import { getFirebaseAdminAuth } from "@/src/Config/Auth/authentification";
import { adminDb } from "@/src/Config/firebase/firebase-admin";
import { authConfig } from "@/src/Config/firebase/firebase-auth-edge";
import { userAdminRef } from "@/src/services/server/user";
import { UserProfile, CreateUserInput, UpdateUserInput } from "@/src/Type/auth";
import { requireRole } from "@/src/Utils/permission";
import { FieldValue } from "firebase-admin/firestore";
import { getTokens } from "next-firebase-auth-edge";
import { cookies } from "next/headers";
import { connection } from "next/server";

export async function createUser(user: CreateUserInput) {
  try {
    await requireRole(["super-admin", "admin"]);

    const auth = getFirebaseAdminAuth();
    try {
      await auth.getUserByEmail(user.email);

      return {
        success: false,
        message: "Cette adresse email est déjà utilisée",
      };
    } catch (error: any) {
      if (error.code !== "auth/user-not-found") {
        throw error;
      }
    }

    const firebaseUser = await auth.createUser({
      email: user.email,
      password: user.password,
    });
    await auth.setCustomUserClaims(firebaseUser.uid, { role: user.role });

    await userAdminRef.doc(firebaseUser.uid).set({
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      phone: user.phoneNumber,
      postName: user.postName,
      role: user.role,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Utilisateur créé avec succès",
    };
  } catch (error) {
    console.error("Error creating user:", error);
    return {
      success: false,
      message: "Impossible de créer l'utilisateur",
    };
  }
}

export async function getUsers(): Promise<UserProfile[]> {
  try {
    await requireRole(["super-admin", "admin"]);

    const auth = getFirebaseAdminAuth();

    const result = await auth.listUsers();

    const users = await Promise.all(
      result.users
        .filter((user) => user.customClaims?.role !== "super-admin")
        .map(async (user) => {
          const userDoc = await adminDb.collection("users").doc(user.uid).get();
          const profile = userDoc.data();

          return {
            uid: user.uid,
            email: user.email ?? "",
            firstname: profile?.firstname ?? "",
            lastname: profile?.lastname ?? "",
            phone: profile?.phone ?? "",
            role: user.customClaims?.role ?? "member",
            postName: profile?.postName ?? "",
          };
        }),
    );

    return users;
  } catch (error) {
    console.error("Error getting users:", error);
    throw new Error("Impossible de récupérer les utilisateurs");
  }
}

export async function getAuthenticatedUser() {
  await connection();
  const tokens = await getTokens(await cookies(), authConfig);

  if (!tokens) {
    throw new Error("Utilisateur non authentifié");
  }

  return {
    uid: tokens.decodedToken.uid,
    email: tokens.decodedToken.email!,
    role: tokens.decodedToken.role,
  };
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  try {
    const currentUser = await getAuthenticatedUser();

    const doc = await userAdminRef.doc(currentUser.uid).get();

    if (!doc.exists) {
      return null;
    }
    const data = doc.data();

    return {
      ...data,
      uid: doc.id,
      createdAt: data?.createdAt?.toDate().toISOString() ?? null,
      updatedAt: data?.updatedAt?.toDate().toISOString() ?? null,
    } as UserProfile;
  } catch (error) {
    console.error("Erreur lors de la récupération de l'utilisateur :", error);
    return null;
  }
}
export async function deleteUser(userId: string) {
  try {
    const currentUser = await requireRole(["super-admin", "admin"]);

    const auth = getFirebaseAdminAuth();

    const targetUser = await auth.getUser(userId);

    const targetRole = targetUser.customClaims?.role;

    if (currentUser.role === "admin" && targetRole !== "member") {
      return {
        success: false,
        message: "Vous n'avez pas la permission de supprimer cet utilisateur",
      };
    }

    await auth.deleteUser(userId);

    await adminDb.collection("users").doc(userId).delete();

    return {
      success: true,
      message: "Le compte a été supprimé avec succès",
    };
  } catch (error) {
    console.error("Error deleting user:", error);

    return {
      success: false,
      message: "Impossible de supprimer l'utilisateur",
    };
  }
}

export async function updateUser(userId: string, data: UpdateUserInput) {
  try {
    const currentUser = await requireRole(["super-admin", "admin"]);

    const auth = getFirebaseAdminAuth();

    const targetUser = await auth.getUser(userId);

    if (
      currentUser.role === "admin" &&
      targetUser.customClaims?.role !== "member"
    ) {
      throw new Error(
        "Vous n'avez pas la permission de modifier cet utilisateur",
      );
    }

    const authUpdate: {
      email?: string;
      password?: string;
    } = {};

    if (data.email) {
      authUpdate.email = data.email;
    }

    if (data.password) {
      authUpdate.password = data.password;
    }

    if (Object.keys(authUpdate).length > 0) {
      await auth.updateUser(userId, authUpdate);
    }

    await auth.setCustomUserClaims(userId, {
      role: data.role,
    });

    await userAdminRef.doc(userId).update({
      firstname: data.firstname,
      lastname: data.lastname,
      phone: data.phoneNumber,
      postName: data.postName,
      email: data.email,
      role: data.role,
      updatedAt: FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Utilisateur modifié avec succès",
    };
  } catch (error) {
    console.error("Error updating user:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Impossible de modifier l'utilisateur",
    };
  }
}

export async function disableUser() {}
