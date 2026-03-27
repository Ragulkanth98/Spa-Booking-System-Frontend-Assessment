import React, { useEffect, useState } from "react";
import { useAppStore } from "../../../app/store";
import useDebounce from "../../../shared/hooks/useDebounce";

const SearchBar = () => {
  const searchTerm = useAppStore((state) => state.searchTerm);
  const setSearchTerm = useAppStore((state) => state.setSearchTerm);

  const [inputValue, setInputValue] = useState(searchTerm);
  const debouncedValue = useDebounce(inputValue, 250);

  useEffect(() => {
    setSearchTerm(debouncedValue);
  }, [debouncedValue, setSearchTerm]);

  return (
    <div style={{ minWidth: 260 }}>
      <input
        type="text"
        placeholder="Search client / service"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 12px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          outline: "none",
          background: "#fff",
        }}
      />
    </div>
  );
};

export default SearchBar;