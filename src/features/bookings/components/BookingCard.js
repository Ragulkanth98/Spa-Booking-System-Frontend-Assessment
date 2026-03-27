import React, { memo } from "react";
import { useDrag } from "react-dnd";
import { useAppStore } from "../../../app/store";
import { BOOKING_STATUS_COLORS } from "../../../shared/utils/constants";

const BookingCard = ({ booking, therapistName }) => {
  const setSelectedBooking = useAppStore((state) => state.setSelectedBooking);

  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: "BOOKING",
      item: {
        id: booking.id,
        booking,
      },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [booking]
  );

  const handleClick = () => {
    console.log("BOOKING CARD CLICKED:", booking);
    setSelectedBooking(booking);
  };

  return (
    <div
      ref={dragRef}
      onClick={handleClick}
      style={{
        background:
          BOOKING_STATUS_COLORS[(booking.status || "").toLowerCase()] || "#3B82F6",
        color: "#fff",
        borderRadius: 8,
        padding: "6px 8px",
        fontSize: 12,
        cursor: "pointer",
        opacity: isDragging ? 0.5 : 1,
        boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          fontWeight: 700,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {booking.clientName}
      </div>
      <div
        style={{
          fontSize: 11,
          opacity: 0.95,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {booking.service}
      </div>
      <div style={{ fontSize: 10, marginTop: 4, opacity: 0.9 }}>
        {therapistName}
      </div>
    </div>
  );
};

export default memo(BookingCard);