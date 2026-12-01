"use client"
import React from "react";
import { EmailIcon } from "@/src/Lib/icons";

interface inputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    className?: string;
}

function EmailField({ label, error, className, ...props }: inputProps) {
    return (
      <div className="w-full flex flex-col">
        <label className="label text-base-content" htmlFor={props.id}>
          {label}
        </label>
        <label
          className={`input bg-accent/10 backdrop-blur-[15px] validator w-full ${className || ""}`}
        >
          <EmailIcon style="size-4.5!" />
          <input
            type="email"
            placeholder="exemple@gmail.com"
            aria-label={label}
            {...props}
          />
        </label>
        {error && <span className="text-[12px] text-error">{error}</span>}
      </div>
    );
}

export default EmailField;
