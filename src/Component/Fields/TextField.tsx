"use client";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  type: string;
  desc?: string;
}

function TextField({
  label,
  error,
  type,
  placeholder,
  desc,
  ...props
}: InputProps) {
  return (
    <div className="flex items-start justify-start flex-col gap-1 w-full">
      {label && <label htmlFor={props.id}>{label}</label>}
      <input
        className="input validator w-full bg-accent/10 backdrop-blur-[15px]"
        {...props}
        type={type}
        placeholder={placeholder}
        aria-label={label}
      />
      {desc && <span className="text-[15px] text-gray-400">{desc}</span>}
      {error && <span className="text-error text-[15px]">{error}</span>}
    </div>
  );
}

export default TextField;
