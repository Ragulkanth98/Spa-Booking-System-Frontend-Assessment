import React, { memo } from "react";
import { useDrop } from "react-dnd";
import { useAppStore } from "../../../app/store";
import { logEvent } from "../../../shared/utils/logger";
import BookingCard from "../../bookings/components/BookingCard";

const CalendarCell = ({ therapist, rowIndex, booking }) => {
  const updateBooking = useAppStore((state) => state.updateBooking);

  const [, dropRef] = useDrop(
    () => ({
      accept: "BOOKING",
      drop: async (dragItem) => {
        const draggedBooking = dragItem.booking;
        if (!draggedBooking) return;

        const optimisticBooking = {
          ...draggedBooking,
          therapistId: therapist.id,
          timeSlot: rowIndex,
        };

        updateBooking(optimisticBooking);
        logEvent("BOOKING_DRAGGED_LOCAL_ONLY", {
          id: draggedBooking.id,
          therapistId: therapist.id,
          timeSlot: rowIndex,
        });
      },
    }),
    [therapist, rowIndex, updateBooking]
  );

  return (
    <div
      ref={dropRef}
      style={{
        height: "100%",
        width: "100%",
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        background: booking ? "#f8fafc" : "#ffffff",
        padding: 4,
      }}
    >
      {booking ? (
        <BookingCard booking={booking} therapistName={therapist.name} />
      ) : null}
    </div>
  );
};

export default memo(CalendarCell);