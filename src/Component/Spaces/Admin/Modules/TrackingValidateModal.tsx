"use client";
import { changeToAbsent, changeToLateFunction, changeToPresentFunction, validatePresente } from "@/app/(admin)/actions/atendanceTracking";
import PrimaryButton from "@/src/Component/Button/PrimaryButton";
import TextField from "@/src/Component/Fields/TextField";
import Loading from "@/src/Component/Loading/Loading";
import useGetUsers from "@/src/hooks/userGetUsers";
import { AttendanceTracking } from "@/src/Type/modules";
import React, { useTransition } from "react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import toast from "react-hot-toast";

interface props {
  selectedTrackData: AttendanceTracking | null;
  setSelectedTrackData: Dispatch<SetStateAction<AttendanceTracking | null>>;
  buttonStyle?: string;
  buttonText: string;
  toolTipText: string;
  trackData: AttendanceTracking;
}

function TrackingValidateModal({
  selectedTrackData,
  setSelectedTrackData,
  buttonText,
  buttonStyle,
  toolTipText,
  trackData,
}: props) {
  const [modalId, setModalId] = useState<string | null>(null);
  const [changeToLate, setChangeToLate] = useState(false);
  const [isChangeToAbsent, setIsChangeToAbsent] = useState(false);
  const [initState, setInitState] = useState<"pending" | "validate">("pending");
  const [absentReason, setAbsentReason] = useState("");
  const [lateReason, setLateReason] = useState("");
  const [lateDuration, setLateDuration] = useState(0);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (selectedTrackData) {
      setInitState(selectedTrackData.status.state);
    }
  }, [selectedTrackData]);

  const { users } = useGetUsers();
  const displayUserName = (userId: string): string => {
    const user = users.find((user) => user.uid === userId);
    return user ? `${user.firstname}` : "Utilisateur inconnu";
  };

  useEffect(() => {
    setModalId(`modal-${crypto.randomUUID()}`);
  }, []);

  const buttonStyleCommon =
    "w-full bg-info-content p-2 h-full mt-2 rounded-box cursor-pointer flex flex-row gap-2 items-center justify-center";
  if (!modalId) return null;

  function handleOpen() {
    if (!modalId) return null;
    setSelectedTrackData(trackData);
    (document.getElementById(modalId) as HTMLDialogElement)?.showModal();
  }

  const handleChangeToLate = () => {
    setChangeToLate(!changeToLate);
  };

  const handleChangeToAbsent = () => {
    setIsChangeToAbsent(!isChangeToAbsent);
  };

  const handleValidatePresent = async (targetState: "pending" | "validate") => {
    if (!selectedTrackData) {
      return toast.error("ID des données introuvable !");
    }
    startTransition(async () => {
      const result = await validatePresente(selectedTrackData.uid, targetState);

      if (result.success) {
        toast.success(result.message);
        setInitState(targetState);
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleSubmitAbsent = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedTrackData) {
      return toast.error("ID des données introuvable !");
    }

    if (!absentReason.trim()) {
      return toast.error("Veuillez indiquer une raison.");
    }
    startTransition(async () => {
      const result = await changeToAbsent(selectedTrackData.uid, absentReason);

      if (result?.success) {
        toast.success(result.message);
        setIsChangeToAbsent(false);
        setAbsentReason("");
      } else {
        toast.error(result?.message ?? "Erreur inconnue");
      }
    });
  };

  const handleSubmitLate = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedTrackData) {
      return toast.error("ID des données introuvable !");
    }
    if (!lateReason.trim()) {
      return {
        succes: false,
        message: "Veuillez inquer la raison du retard",
      };
    }
    if (!lateDuration) {
      return {
        succes: false,
        message: "Veuillez inquer la durée du retard",
      };
    }
    startTransition(async () => {
      const result = await changeToLateFunction(
        selectedTrackData.uid,
        lateReason,
        lateDuration,
      );

      if (result?.success) {
        toast.success(result.message);
        setChangeToLate(false);
        setLateReason("");
        setLateDuration(0);
      } else {
        toast.error(result?.message ?? "Erreur inconnue");
      }
    });
  };

  const handleChangeToPresent = () => {
    if (!selectedTrackData) {
      return toast.error("ID des données introuvable !");
    }
    startTransition(async () => {
      const result = await changeToPresentFunction(selectedTrackData.uid);
      if (result?.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <React.Fragment>
      <button
        data-tip={toolTipText}
        className={buttonStyle}
        onClick={handleOpen}
      >
        {buttonText}
      </button>

      <dialog id={modalId} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Validation de présence !</h3>
          <div className="bg-info-content p-4 w-full mt-2 rounded-box">
            <span>Date de rencontre : 05-08-2026</span>
          </div>
          <div className="flex md:flex-row flex-col items-start gap-2 mt-2">
            <div className="w-full md:w-1/2 bg-info-content p-2 mt-2 rounded-box flex justify-center">
              <span>{displayUserName(selectedTrackData?.userId ?? "")}</span>
            </div>
            <div className="w-full md:w-1/2">
              <button
                className={`${buttonStyleCommon} ${initState === "pending" ? "bg-warning text-black text-sm" : "bg-success"}`}
                onClick={() => handleValidatePresent("validate")}
              >
                {initState === "pending"
                  ? "En atennte / cliquer pour valider"
                  : initState === "validate"
                    ? "Validé"
                    : "Inconnu"}
              </button>
            </div>
          </div>
          <div className="flex md:flex-row flex-col items-start gap-2 mt-2">
            <button
              className={`${buttonStyleCommon} ${selectedTrackData?.status.value === "present" ? "bg-success text-black" : ""}`}
              onClick={handleChangeToPresent}
            >
              Présent
            </button>
            <button
              className={`${buttonStyleCommon} ${selectedTrackData?.status.value === "absent" ? "bg-error! text-black" : ""}`}
              onClick={handleChangeToAbsent}
            >
              Absent
            </button>
            <button
              className={`${buttonStyleCommon} ${selectedTrackData?.status.value === "late" ? "bg-warning text-black" : ""}`}
              onClick={handleChangeToLate}
            >
              Retard
            </button>
          </div>
          {isChangeToAbsent && (
            <form
              className="w-full flex flex-col gap-2 mt-2"
              onSubmit={handleSubmitAbsent}
            >
              <p className="text-center text-2xl mt-1">
                Finalement {displayUserName(selectedTrackData?.userId ?? "")}{" "}
                est absent(e)
              </p>
              <TextField
                type="text"
                label="Justificatif"
                placeholder="Veuillez fournir la raison de l'absence"
                value={absentReason}
                onChange={(e) => setAbsentReason(e.target.value)}
                required
              />
              <PrimaryButton
                text="Modifier"
                type="submit"
                loading={isPending}
              />
            </form>
          )}
          {changeToLate && (
            <form
              className="flex flex-col gap-2 mt-2"
              onSubmit={handleSubmitLate}
            >
              <p className="text-center text-2xl mt-1">
                Finalement {displayUserName(selectedTrackData?.userId ?? "")}{" "}
                est en retard
              </p>
              <TextField
                type="text"
                label="Justificatif"
                placeholder="Veuillez demander la raison du retard"
                onChange={(e) => setLateReason(e.target.value)}
              />
              <TextField
                type="numbeer"
                label="Le temps de retard"
                placeholder="Veuillez fournir le temps du retard"
                onChange={(e) => setLateDuration(Number(e.target.value))}
              />
              <PrimaryButton
                text="Modifier"
                type="submit"
                loading={isPending}
              />
            </form>
          )}
          {selectedTrackData?.status.raisonStatus && (
            <p className="mt-2">
              Justificatif : {selectedTrackData?.status.raisonStatus}
            </p>
          )}
          {isPending && (
            <div className="mt-2">
              <Loading />
            </div>
          )}

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Fermer</button>
            </form>
          </div>
        </div>
      </dialog>
    </React.Fragment>
  );
}

export default TrackingValidateModal;
