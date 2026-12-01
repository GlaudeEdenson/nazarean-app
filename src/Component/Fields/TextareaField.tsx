"use client";
import React from "react";

interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "type"
> {
  label?: string;
  error?: string;
  heigth?: string;
  desc?: string;
}

function TextareaField({
  error,
  label,
  placeholder,
  heigth,
  desc,
  ...props
}: TextareaProps) {
  return (
    <div className="w-full flex flex-col">
      <label className="label text-base-content" htmlFor={props.id}>
        {label}
      </label>
      <textarea
        className={`textarea backdrop-blur-[15px] w-full mt-0! p-4 validator ${heigth}`}
        placeholder={placeholder}
        aria-label={label}
        {...props}
      ></textarea>
      {desc && <span className="text-[15px] text-gray-400">{desc}</span>}
      {error && <span className="text-[12px] text-error">{error}</span>}
    </div>
  );
}

export default TextareaField;
