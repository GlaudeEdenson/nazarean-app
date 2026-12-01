"use client";
import React from "react";

interface Option {
  label: string;
  value: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: Option[];
  desc?: string;
}

function SelectField({
  label,
  error,
  options,
  desc,
  ...props
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1 w-full items-start">
      {label && <label htmlFor={props.id}>{label}</label>}
      <select
        className="select validator w-full rounded-box bg-accent/50 backdrop-blur-[15px]"
        {...props}
      >
        {options.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {desc && <span className="text-[15px] text-gray-400">{desc}</span>}
      {error && <span className="text-error text-[15px]">{error}</span>}
    </div>
  );
}

export default SelectField;
