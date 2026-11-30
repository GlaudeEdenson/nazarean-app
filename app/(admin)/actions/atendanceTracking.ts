"use server";
import { AppError } from "@/src/Lib/error";
import { attendanceTrackingAdminRef } from "@/src/services/server/modules copy";
import { requireRole } from "@/src/Utils/permission";
import { FieldValue } from "firebase-admin/firestore";

export async function validatePresente(id: string, validateState: string) {
  try {
    await requireRole(["super-admin", "admin"]);

    const trackRef = await attendanceTrackingAdminRef.doc(id).get();

    if (!trackRef.exists) {
      return {
        success: false,
        message: "Introuvable",
      };
    }

    const trackData = trackRef.data();

    if (trackData?.status.state === "validate") {
      return {
        success: false,
        message: "Vous avez déjà validé la présence de cet utilisateur.",
      };
    }

    await attendanceTrackingAdminRef.doc(id).update({
      "status.state": validateState,
      "status.validateDate": FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Présence validée",
    };
  } catch (error) {
    console.error("Erreur lors de la validation de la présence :", error);

    return {
      success: false,
      message:
        error instanceof AppError
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
    };
  }
}

export async function changeToAbsent(id: string, newReason: string) {
  try {
    await requireRole(["super-admin", "admin"]);

    const trackRef = await attendanceTrackingAdminRef.doc(id).get();

    if (!trackRef.exists) {
      return {
        success: false,
        message: "Introuvable",
      };
    }
    await attendanceTrackingAdminRef.doc(id).update({
      "status.value": "absent",
      "status.state": "pending",
      "status.raisonStatus": newReason,
      "status.validateDate": FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Statut mis à jour : absent",
    };
  } catch (error) {
    console.error("Erreur lors du change de l'état :", error);

    return {
      success: false,
      message:
        error instanceof AppError
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
    };
  }
}

export async function changeToLateFunction(
  id: string,
  newReason: string,
  lateDuration: number,
) {
  try {
    await requireRole(["super-admin", "admin"]);

    const trackRef = await attendanceTrackingAdminRef.doc(id).get();

    if (!trackRef.exists) {
      return {
        success: false,
        message: "Introuvable",
      };
    }
    await attendanceTrackingAdminRef.doc(id).update({
      "status.value": "late",
      "status.state": "pending",
      "status.lateDuration": lateDuration,
      "status.raisonStatus": newReason,
      "status.validateDate": FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Statut mis à jour : absent",
    };
  } catch (error) {
    console.error("Erreur lors du change de l'état :", error);

    return {
      success: false,
      message:
        error instanceof AppError
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
    };
  }
}

export async function changeToPresentFunction(id: string) {
  try {
    await requireRole(["super-admin", "admin"]);

    const trackRef = await attendanceTrackingAdminRef.doc(id).get();

    if (!trackRef.exists) {
      return {
        success: false,
        message: "Introuvable",
      };
    }

    const trackData = trackRef.data();

    if (trackData?.status.value === "present") {
      return {
        success: false,
        message: "Cet utilisateur est déjà présent",
      };
    }
    await attendanceTrackingAdminRef.doc(id).update({
      "status.value": "present",
      "status.state": "pending",
      "status.raisonStatus": "",
      "status.validateDate": FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: "Statut mis à jour : présent",
    };
  } catch (error) {
    console.error("Erreur lors du change de l'état :", error);

    return {
      success: false,
      message:
        error instanceof AppError
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
    };
  }
}
