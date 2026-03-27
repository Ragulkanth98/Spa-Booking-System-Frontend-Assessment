import React, { useEffect, useMemo, useRef } from "react";
import { useAppStore } from "../../../app/store";
import { TIME_SLOTS } from "../../../shared/utils/dateUtils";
import TherapistHeader from "./TherapistHeader";
import CalendarCell from "./CalendarCell";

const CELL_WIDTH = 180;
const CELL_HEIGHT = 60;

const CalendarGrid = () => {
  const bookings = useAppStore((state) => state.bookings);
  const therapists = useAppStore((state) => state.therapists);
  const searchTerm = useAppStore((state) => state.searchTerm);
  const filters = useAppStore((state) => state.filters);

  const scrollContainerRef = useRef(null);

  const filteredTherapists = useMemo(() => {
    if (!therapists?.length) return [];
    if (filters.therapistId === "all") return therapists;

    return therapists.filter(
      (therapist) => String(therapist.id) === String(filters.therapistId),
    );
  }, [therapists, filters.therapistId]);

  const filteredBookings = useMemo(() => {
    if (!bookings?.length) return [];

    const normalizedSearch = searchTerm.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        !normalizedSearch ||
        booking.clientName?.toLowerCase().includes(normalizedSearch) ||
        booking.service?.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        filters.status === "all" ||
        (booking.status || "").toLowerCase() === filters.status.toLowerCase();

      const matchesTherapist =
        filters.therapistId === "all" ||
        String(booking.therapistId) === String(filters.therapistId);

      return matchesSearch && matchesStatus && matchesTherapist;
    });
  }, [bookings, searchTerm, filters.status, filters.therapistId]);

  console.log("ALL BOOKINGS:", bookings);
  console.log("FILTERED BOOKINGS:", filteredBookings);
  console.log("THERAPISTS:", filteredTherapists);

  const bookingMap = useMemo(() => {
    const map = new Map();

    for (const booking of filteredBookings) {
      map.set(`${booking.therapistId}-${booking.timeSlot}`, booking);
    }

    console.log("BOOKING MAP KEYS:", Array.from(map.keys()));
    return map;
  }, [filteredBookings]);

  const firstVisibleSlot = useMemo(() => {
    if (!filteredBookings.length) return 0;
    return Math.min(
      ...filteredBookings.map((booking) => booking.timeSlot || 0),
    );
  }, [filteredBookings]);

  useEffect(() => {
    if (!scrollContainerRef.current) return;

    const targetScrollTop = Math.max(firstVisibleSlot * CELL_HEIGHT - 120, 0);
    scrollContainerRef.current.scrollTop = targetScrollTop;
  }, [firstVisibleSlot]);

  const totalGridWidth = Math.max(filteredTherapists.length * CELL_WIDTH, 300);

  if (!filteredTherapists.length) {
    return <div style={{ padding: 16 }}>No therapists available.</div>;
  }

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        background: "#ffffff",
      }}
    >
      <div
        ref={scrollContainerRef}
        style={{
          flex: 1,
          overflow: "auto",
          borderTop: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            width: totalGridWidth,
            minWidth: "100%",
          }}
        >
          <TherapistHeader therapists={filteredTherapists} />

          {TIME_SLOTS.map((slot, rowIndex) => (
            <div
              key={`${slot}-${rowIndex}`}
              style={{
                display: "flex",
                height: CELL_HEIGHT,
              }}
            >
              {filteredTherapists.map((therapist) => {
                const booking =
                  bookingMap.get(`${therapist.id}-${rowIndex}`) || null;

                return (
                  <div
                    key={`${therapist.id}-${rowIndex}`}
                    style={{
                      width: CELL_WIDTH,
                      minWidth: CELL_WIDTH,
                      height: CELL_HEIGHT,
                    }}
                  >
                    <CalendarCell
                      therapist={therapist}
                      rowIndex={rowIndex}
                      booking={booking}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarGrid;
