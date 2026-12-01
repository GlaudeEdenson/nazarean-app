import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useGetCurrentUser from "@/src/hooks/useGetCurrentUser";
import toast from "react-hot-toast";
import {
  AttendanceTrackingFormType,
  attendanceTrackingSchema,
} from "@/src/Type/modules";
import { createConfirm } from "@/app/(members)/actions/atendanceTracking";
import TextField from "@/src/Component/Fields/TextField";
import { Coords, useGetLocalisation } from "@/src/hooks/useGetLocalisation";
import Loading from "@/src/Component/Loading/Loading";

interface Props {
  style: string;
  buttonText: string;
  title?: string;
  textcontent?: string;
  validateTextBtn?: string;
  cancelTextBtn?: string;
  onCancel: () => void;
  isNotPresent?: boolean;
  lateText?: string;
  absentText?: string;
  placeholder?: string;
  selectedDate: Date | null;
  statusValue: "present" | "late" | "absent";
  setError: Dispatch<SetStateAction<string>>;
  isLate?: boolean;
}

export default function ValidateFormModal({
  style,
  buttonText,
  title,
  textcontent,
  validateTextBtn,
  cancelTextBtn,
  onCancel,
  isNotPresent,
  placeholder,
  selectedDate,
  statusValue,
  setError,
  isLate,
}: Props) {
  const [modalId, setModalId] = useState<string | null>(null);
  const { currentUser, loading: userLoading } = useGetCurrentUser();
  const [formError, setFormError] = useState<string | null>(null);
  const { getLocation } = useGetLocalisation();
  useEffect(() => {
    setModalId(`modal-${crypto.randomUUID()}`);
  }, []);

  const formValues = useMemo(
    () => ({
      userId: currentUser?.uid ?? "",
      attendanceTrackingDay: selectedDate ?? new Date(),
      status: {
        value: statusValue,
        state: "pending" as const,
      },
    }),
    [currentUser?.uid, selectedDate, statusValue],
  );

  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<AttendanceTrackingFormType>({
    resolver: zodResolver(attendanceTrackingSchema),
    values: formValues,
  });
  if (!modalId) return null;

  const onSubmit: SubmitHandler<AttendanceTrackingFormType> = async (data) => {
    try {
      setFormError(null);
      let position: Coords | null = null;
      const wordMap: Record<typeof data.status.value, string> = {
        present: "présence",
        absent: "absence",
        late: "retard",
      };
      const word = wordMap[data.status.value];
      if (data.status.value !== "absent") {
        position = await getLocation();
        if (!position) {
          setFormError(
            "Impossible de récupérer votre position. Vérifiez l'autorisation de géolocalisation puis réessayez.",
          );
          return;
        }
      }

      const result = await createConfirm(data, word, position);

      if (result?.success === true) {
        (document.getElementById(modalId) as HTMLDialogElement)?.close();
        toast.success(result.message);
      } else {
        setFormError(result?.message ?? "Erreur inconnu");
      }
    } catch (error) {
      console.error(error);
      setFormError(
        error instanceof Error
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
      );
      setError(
        error instanceof Error
          ? error.message
          : "Une erreur s'est produite, veuillez réessayer plus tard !",
      );
    }
  };

  return (
    <>
      <button
        type="button"
        className={`flex-1 md:flex-none py-2 rounded-box cursor-pointer px-4 text-black  ${style}`}
        disabled={userLoading}
        onClick={() =>
          (document.getElementById(modalId) as HTMLDialogElement)?.showModal()
        }
      >
        {buttonText}
      </button>

      <dialog id={modalId} className="modal">
        <div className="modal-box bg-accent/50 backdrop-blur-[15px]">
          <h3 className="font-bold text-lg">{title}</h3>

          <p className="py-4">{textcontent}</p>

          <div className="modal-action w-full mt-0">
            <form
              method="dialog"
              className="w-full flex items-end flex-col gap-3"
              onSubmit={handleSubmit(onSubmit)}
            >
              {isNotPresent && (
                <TextField
                  label="Justificatif"
                  placeholder={placeholder}
                  type="text"
                  {...register("status.raisonStatus")}
                  error={errors.status?.raisonStatus?.message}
                />
              )}
              {isLate && (
                <TextField
                  label="Temps de retard en minute"
                  placeholder="Veuillez noter le temps de retard"
                  type="number"
                  {...register("status.lateDuration", { valueAsNumber: true })}
                  error={errors.status?.lateDuration?.message}
                  min={1}
                />
              )}

              {formError && (
                <p className="text-error text-sm w-full">{formError}</p>
              )}
              <div className="flex gap-2 items-center">
                <button
                  className="btn btn-error rounded-box text-black"
                  type="button"
                  onClick={() => {
                    onCancel();
                    (
                      document.getElementById(modalId) as HTMLDialogElement
                    )?.close();
                  }}
                >
                  {cancelTextBtn || "Annuler"}
                </button>
                <button
                  className="btn btn-success rounded-box text-black"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {validateTextBtn || "Ok"} {isSubmitting && <Loading />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
