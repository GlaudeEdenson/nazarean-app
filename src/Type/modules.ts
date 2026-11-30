import z from "@/src/Config/zod";
import { Timestamp } from "firebase-admin/firestore";

export const positionSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().nonnegative(),
});

export const attendanceStatusValueSchema = z.enum([
  "present",
  "late",
  "absent",
]);

export const attendanceStatusStateSchema = z.enum(["pending", "validate"]);

export const attendanceTrackingSchema = z.object({
  userId: z.string().min(1, "Utilisateur non identifié"),
  attendanceTrackingDay: z.date(),

  status: z
    .object({
      value: attendanceStatusValueSchema,
      state: attendanceStatusStateSchema,
      raisonStatus: z.string().optional(),
      validateDate: z.date().optional(),
      lateDuration: z.number().optional(),
    })
    .superRefine((status, ctx) => {
      const isLate = status.value === "late";
      const isAbsent = status.value === "absent";

      if ((isLate || isAbsent) && !status.raisonStatus?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["raisonStatus"],
          message: isLate
            ? "La raison du retard est obligatoire"
            : "La raison de l'absence est obligatoire",
        });
      }

      if (
        isLate &&
        (status.lateDuration === undefined || status.lateDuration <= 0)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["lateDuration"],
          message: "La durée du retard est obligatoire (supérieure à 0)",
        });
      }
    }),
});

export type AttendanceTrackingFormType = z.infer<
  typeof attendanceTrackingSchema
>;

export type AttendanceTracking = {
  uid: string;
  attendanceTrackingDay: Timestamp;
  userId: string;

  status: {
    value: "present" | "late" | "absent";
    state: "pending" | "validate";
    validateDate: Date;
    raisonStatus: string;
    lateDuration: number;
  };
};
