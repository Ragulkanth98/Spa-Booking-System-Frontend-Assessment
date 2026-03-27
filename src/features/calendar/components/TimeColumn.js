import React, { memo } from "react";
import { TIME_SLOTS } from "../../../shared/utils/dateUtils";

const TimeColumn = () => {
  return (
    <div
      style={{
        width: 90,
        minWidth: 90,
        borderRight: "1px solid #d1d5db",
        background: "#ffffff",
        position: "sticky",
        left: 0,
        zIndex: 4,
      }}
    >
      <div
        style={{
          height: 48,
          borderBottom: "1px solid #d1d5db",
          background: "#f9fafb",
          position: "sticky",
          top: 0,
          zIndex: 5,
        }}
      />
      {TIME_SLOTS.map((slot) => (
        <div
          key={slot}
          style={{
            height: 60,
            borderBottom: "1px solid #e5e7eb",
            padding: "6px 8px",
            fontSize: 12,
            color: "#6b7280",
            background: "#ffffff",
          }}
        >
          {slot}
        </div>
      ))}
    </div>
  );
};

export default memo(TimeColumn);