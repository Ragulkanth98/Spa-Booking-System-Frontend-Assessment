import React from "react";
import { useAppStore } from "../../../app/store";

const SidebarPanel = () => {
  const selectedBooking = useAppStore((state) => state.selectedBooking);
  const therapists = useAppStore((state) => state.therapists);
  const setSelectedBooking = useAppStore((state) => state.setSelectedBooking);

  const therapist = therapists.find(
    (item) => String(item.id) === String(selectedBooking?.therapistId)
  );
  console.log("SELECTED BOOKING:", selectedBooking);
  return (
    <div
      style={{
        width: 320,
        minWidth: 320,
        borderLeft: "1px solid #e5e7eb",
        background: "#ffffff",
        padding: 16,
        overflowY: "auto",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Booking Details</h3>

      {!selectedBooking ? (
        <p style={{ color: "#6b7280" }}>Select a booking to view details.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <InfoRow label="Client" value={selectedBooking.clientName} />
          <InfoRow label="Service" value={selectedBooking.service} />
          <InfoRow label="Therapist" value={therapist?.name || "-"} />
          <InfoRow label="Time Slot" value={String(selectedBooking.timeSlot)} />
          <InfoRow label="Duration" value={`${selectedBooking.duration} mins`} />
          <InfoRow label="Status" value={selectedBooking.status} />
          <InfoRow label="Notes" value={selectedBooking.notes || "-"} />

          <button
            onClick={() => setSelectedBooking(null)}
            style={{
              padding: "10px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "8px",
              background: "#fff",
              cursor: "pointer",
              marginTop: 8,
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div
    style={{
      padding: "10px 12px",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      background: "#f9fafb",
    }}
  >
    <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
      {label}
    </div>
    <div style={{ fontWeight: 600 }}>{value}</div>
  </div>
);

export default SidebarPanel;