"use client";
import React, { useState, useEffect } from "react";

interface ConfirmProps {
  tile: string;
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}

export default function Confirm({
  tile,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  children,
}: ConfirmProps) {
  const [modalId, setModalId] = useState<string | null>(null);

  useEffect(() => {
    setModalId(`modal-${crypto.randomUUID()}`);
  }, []);

  if (!modalId) return null;
  return (
    <>
      <div
        onClick={() =>
          (document.getElementById(modalId) as HTMLDialogElement)?.showModal()
        }
      >
        {children}
      </div>
      <dialog id={modalId} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">{tile}</h3>
          <p className="py-4">{message}</p>
          <div className="modal-action">
            <div className="flex gap-2">
              <button
                className="btn rounded-box bg-error text-white border-none"
                onClick={() => {
                  onCancel();
                  (
                    document.getElementById(modalId) as HTMLDialogElement
                  )?.close();
                }}
              >
                {cancelText}
              </button>
              <button
                className="btn rounded-box bg-primary text-white border-none"
                onClick={() => {
                  onConfirm();
                  (
                    document.getElementById(modalId) as HTMLDialogElement
                  )?.close();
                }}
              >
                {confirmText}
              </button>
            </div>
          </div>
          <div
            className="modal-backdrop"
            onClick={() => {
              onCancel();
              (document.getElementById(modalId) as HTMLDialogElement)?.close();
            }}
          />
        </div>
      </dialog>
    </>
  );
}
