"use client"
import React from "react";

interface FileFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

function FileField({ label, error, placeholder, ...props }: FileFieldProps) {
  return (
    <div className="flex items-start justify-start flex-col gap-1 w-full">
      {label && <label htmlFor={props.id}>{label}</label>}
      <input
        type="file"
        id={props.id}
        accept="image/png, image/jpeg, image/webp"
        className="p-2 cursor-pointer backdrop-blur-[15px] bg-primary text-white lg:w-fit! w-full"
        {...props}
      />
      {error && <span className="text-error text-[15px]">{error}</span>}
    </div>
  );
}

export default FileField;
