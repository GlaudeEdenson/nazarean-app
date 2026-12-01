"use client"
import { SearchIcon } from "@/src/Lib/icons";

interface props {
  placeholder: string;
  onchange: (value: string) => void;
}

function SearchField({ placeholder, onchange }: props) {
  return (
    <label className="input w-full backdrop-blur-[15px]">
      <SearchIcon style="size-4.5!" />
      <input
        type="search"
        required
        placeholder={placeholder}
        onChange={(e) => onchange(e.target.value)}
      />
    </label>
  );
}

export default SearchField;
