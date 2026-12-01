"use server";
import { AppError } from "@/src/Lib/error";
import { attendanceTrackingAdminRef } from "@/src/services/server/modules copy";
import { AttendanceTrackingFormType, positionSchema } from "@/src/Type/modules";
import { requireRole } from "@/src/Utils/permission";
import { endOfDay, startOfDay } from "date-fns";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { distanceInMeters } from "@/src/Utils/geo";
import {
  getSector,
  MAX_ACCURACY_METERS,
  MAX_DISTANCE_METERS,
} from "@/src/Utils/Sector";

export async function createConfirm(
  data: AttendanceTrackingFormType,
  stateKeyWord: string,
  rawPosition: unknown,
) {
  try {
    await requireRole(["member", "admin"]);

    const dayStart = Timestamp.fromDate(startOfDay(data.attendanceTrackingDay));
    const dayEnd = Timestamp.fromDate(endOfDay(data.attendanceTrackingDay));

    const existingSameData = await attendanceTrackingAdminRef
      .where("userId", "==", data.userId)
      .where("attendanceTrackingDay", ">=", dayStart)
      .where("attendanceTrackingDay", "<=", dayEnd)
      .get();

    if (!existingSameData.empty) {
      throw new AppError(
        "Veuillez choisir une autre date, ou rapprochez-vous de vos responsables",
      );
    }

    if (data.status.value !== "absent") {
      const parsed = positionSchema.safeParse(rawPosition);
      if (!parsed.success) {
        return { success: false, message: "Position invalide." };
      }
      const position = parsed.data;

      console.log("Longitude :", position.longitude);
      console.log("Latitude :", position.latitude);

      if (position.accuracy > MAX_ACCURACY_METERS) {
        return {
          success: false,
          message: `Position trop imprécise (±${Math.round(position.accuracy)} m). Activez le GPS ou rapprochez-vous d'une fenêtre, puis réessayez.`,
        };
      }

      const distance = distanceInMeters(position, getSector());

      console.log("Distance :", distance);
      console.log("Distance max :", MAX_DISTANCE_METERS);
      console.log("Précision :", position.accuracy);
      console.log("L'utilisateur :", data.userId);

      if (distance - position.accuracy > MAX_DISTANCE_METERS) {
        return {
          success: false,
          message: "Vous devez être à l'église !",
        };
      }
    }

    await attendanceTrackingAdminRef.add({
      ...data,
      status: {
        ...data.status,
        validateDate: FieldValue.serverTimestamp(),
      },
      createdAt: FieldValue.serverTimestamp(),
    });

    return {
      success: true,
      message: `Merci d'avoir confirmé votre ${stateKeyWord}`,
    };
  } catch (error) {
    console.error("Erreur lors de la création de la confirmation :", error);

    return {
      success: false,
      message:
        error instanceof AppError
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
    };
  }
}
