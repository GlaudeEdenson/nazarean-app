"use client";
import React, { useEffect, useState, useRef } from "react";
import TextField from "./TextField";
import { CloseIcon } from "@/src/Lib/icons";

interface AutoCompleteFieldProps<T extends { id: string }> extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  label?: string;
  placeholder?: string;
  options: T[];
  error?: string | null;
  requiered?: boolean;
  selectedValues?: T[];
  onChange?: (selected: T[]) => void;
  getDisplayValue: (item: T) => string;
  getSearchableText?: (item: T) => string;
  renderOption?: (item: T) => React.ReactNode;
  renderSelectedItem?: (item: T) => React.ReactNode;
}

export function MultiSelect<T extends { id: string }>({
  label,
  placeholder,
  options,
  error,
  requiered,
  selectedValues = [],
  onChange,
  getDisplayValue,
  getSearchableText,
  renderOption,
  renderSelectedItem,
  ...props
}: AutoCompleteFieldProps<T>) {
  const [searchText, setSearchText] = useState("");
  const [filterOptions, setFilterOptions] = useState<T[]>(options);
  const [selectedOptions, setSelectedOptions] = useState<T[]>(selectedValues);
  const [active, setActive] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const setOption = (value: T) => {
    let newSelected: T[];
    if (selectedOptions.some((option) => option.id === value.id)) {
      newSelected = selectedOptions.filter((option) => option.id !== value.id);
    } else {
      newSelected = [...selectedOptions, value];
    }
    setSelectedOptions(newSelected);
    onChange?.(newSelected);
  };

  useEffect(() => {
    const searchFunction = getSearchableText || getDisplayValue;
    const filtered = options.filter((item) =>
      searchFunction(item).toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilterOptions(filtered.length > 0 ? filtered : options);
  }, [searchText, options, getDisplayValue, getSearchableText]);

  useEffect(() => {
    const closeHandler = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setActive(false);
      }
    };

    if (active) {
      document.addEventListener("mousedown", closeHandler);
    }

    return () => {
      document.removeEventListener("mousedown", closeHandler);
    };
  }, [active]);

  useEffect(() => {
    const selectedIds = selectedValues
      .map((v) => v.id)
      .sort()
      .join(",");
    const currentIds = selectedOptions
      .map((v) => v.id)
      .sort()
      .join(",");

    if (selectedIds !== currentIds) {
      setSelectedOptions(selectedValues);
    }
  }, [selectedValues, selectedOptions]);

  return (
    <div className="w-full flex flex-col relative" ref={selectRef}>
      <label className="label text-base-content" htmlFor={props.id}>
        {label}
      </label>
      <div className="flex flex-wrap gap-2 mb-1">
        {selectedOptions.map((opt) => {
          return (
            <span
              key={opt.id}
              className="px-4  rounded-full flex gap-0.5 items-center bg-base-100"
            >
              {renderSelectedItem
                ? renderSelectedItem(opt)
                : getDisplayValue(opt)}
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => setOption(opt)}
              >
                <CloseIcon style="w-5 size-4.5" />
              </button>
            </span>
          );
        })}
      </div>
      <TextField
        type="text"
        placeholder={placeholder || "Seléctionner un ou plusieurs éléments"}
        onChange={(e) => setSearchText(e.target.value)}
        value={searchText}
        onFocus={() => setActive(true)}
        required={requiered}
      />
      {active && (
        <div className="flex flex-col mt-1 shadow-sm p-2 rounded-[10px] max-h-75 overflow-y-auto bg-base-100 absolute z-999 top-17 w-full">
          {filterOptions.map((option) => {
            const isSelected = selectedOptions.some((o) => o.id === option.id);
            return (
              <div key={option.id}>
                <label
                  htmlFor={option.id}
                  className="flex flex-row gap-1 items-center p-2 cursor-pointer hover:bg-base-200"
                >
                  <input
                    type="checkbox"
                    className="checkbox"
                    id={option.id}
                    checked={isSelected}
                    onChange={() => setOption(option)}
                    required={requiered}
                  />
                  {renderOption
                    ? renderOption(option)
                    : getDisplayValue(option)}
                </label>
              </div>
            );
          })}
        </div>
      )}
      {error && <span className="text-[12px] text-error">{error}</span>}
    </div>
  );
}
