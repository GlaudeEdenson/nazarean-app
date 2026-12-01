"use client";
import { EyeCloseIcon, EyeOpenIcon, LockIcon } from "@/src/Lib/icons";
import React, { useState } from "react";

interface inputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

function PasswordField({ label, error, className, ...props }: inputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const toogleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="w-full flex flex-col">
      <label className="label text-base-content" htmlFor={props.id}>
        {label}
      </label>
      <label
        className={`input bg-accent/10 backdrop-blur-[15px] validator w-full ${className || ""}`}
      >
        <LockIcon style="size-4.5!" />
        <input
          type={showPassword ? "text" : "password"}
          className="grow"
          placeholder="Mot de passe"
          {...props}
          aria-label={label}
        />
        {showPassword ? (
          <button
            type="button"
            onClick={toogleShowPassword}
            className="cursor-pointer"
          >
            <EyeOpenIcon style="size-4.5!" />
          </button>
        ) : (
          <button
            type="button"
            onClick={toogleShowPassword}
            className="cursor-pointer"
          >
            <EyeCloseIcon style="size-4.5!" />
          </button>
        )}
      </label>
      {error && <span className="text-[12px] text-error">{error}</span>}
    </div>
  );
}

export default PasswordField;
