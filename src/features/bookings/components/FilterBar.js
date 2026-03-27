import React from "react";
import { useAppStore } from "../../../app/store";

const FilterBar = () => {
  const therapists = useAppStore((state) => state.therapists);
  const filters = useAppStore((state) => state.filters);
  const setFilters = useAppStore((state) => state.setFilters);

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <select
        value={filters.status}
        onChange={(e) => setFilters({ status: e.target.value })}
        style={{
          padding: "10px 12px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          background: "#fff",
        }}
      >
        <option value="all">All Status</option>
        <option value="confirmed">Confirmed</option>
        <option value="checkin">Check-in</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <select
        value={filters.therapistId}
        onChange={(e) => setFilters({ therapistId: e.target.value })}
        style={{
          padding: "10px 12px",
          border: "1px solid #d1d5db",
          borderRadius: "8px",
          background: "#fff",
        }}
      >
        <option value="all">All Therapists</option>
        {therapists.map((therapist) => (
          <option key={therapist.id} value={String(therapist.id)}>
            {therapist.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;