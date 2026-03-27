import React, { memo } from "react";
import { GENDER_COLORS } from "../../../shared/utils/constants";

const TherapistHeader = ({ therapists }) => {
  return (
    <div
      style={{
        display: "flex",
        position: "sticky",
        top: 0,
        zIndex: 3,
        background: "#f9fafb",
      }}
    >
      {therapists.map((therapist) => (
        <div
          key={therapist.id}
          style={{
            width: 180,
            minWidth: 180,
            height: 48,
            borderRight: "1px solid #d1d5db",
            borderBottom: "1px solid #d1d5db",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            background: "#f9fafb",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              color: GENDER_COLORS[therapist.gender] || "#111827",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                display: "inline-block",
                background: GENDER_COLORS[therapist.gender] || "#111827",
              }}
            />
            {therapist.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default memo(TherapistHeader);