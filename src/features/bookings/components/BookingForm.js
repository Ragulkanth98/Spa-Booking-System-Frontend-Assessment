import React, { useEffect, useMemo, useState } from "react";
import { useAppStore } from "../../../app/store";
import { TIME_SLOTS } from "../../../shared/utils/dateUtils";
import { logEvent } from "../../../shared/utils/logger";

const initialForm = {
  clientName: "",
  service: "",
  therapistId: "",
  timeSlot: "",
  duration: 60,
  status: "confirmed",
  notes: "",
};

const BookingForm = () => {
  const therapists = useAppStore((state) => state.therapists);
  const selectedBooking = useAppStore((state) => state.selectedBooking);

  const addBooking = useAppStore((state) => state.addBooking);
  const updateBooking = useAppStore((state) => state.updateBooking);
  const setSelectedBooking = useAppStore((state) => state.setSelectedBooking);

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const isEditMode = useMemo(() => !!selectedBooking, [selectedBooking]);

  useEffect(() => {
    if (selectedBooking) {
      setForm({
        clientName: selectedBooking.clientName || "",
        service: selectedBooking.service || "",
        therapistId: String(selectedBooking.therapistId || ""),
        timeSlot: String(selectedBooking.timeSlot ?? ""),
        duration: selectedBooking.duration || 60,
        status: selectedBooking.status || "confirmed",
        notes: selectedBooking.notes || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedBooking]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setSelectedBooking(null);
  };

  const validateForm = () => {
    if (!form.clientName.trim()) {
      alert("Client name is required");
      return false;
    }

    if (!form.service.trim()) {
      alert("Service is required");
      return false;
    }

    if (!form.therapistId) {
      alert("Therapist is required");
      return false;
    }

    if (form.timeSlot === "") {
      alert("Time slot is required");
      return false;
    }

    return true;
  };

  const buildPayload = () => ({
    clientName: form.clientName.trim(),
    service: form.service.trim(),
    therapistId: Number(form.therapistId),
    timeSlot: Number(form.timeSlot),
    duration: Number(form.duration),
    status: form.status,
    notes: form.notes.trim(),
  });

  const handleCreateBooking = async (payload) => {
    const tempId = Date.now();

    const optimisticBooking = {
      id: tempId,
      bookingId: tempId,
      ...payload,
      status: payload.status || "confirmed",
    };

    addBooking(optimisticBooking);
    logEvent("BOOKING_CREATED_LOCAL_ONLY", optimisticBooking);

    return optimisticBooking;
  };

  const handleUpdateExistingBooking = async (payload) => {
    if (!selectedBooking) return;

    const optimisticBooking = {
      ...selectedBooking,
      ...payload,
    };

    updateBooking(optimisticBooking);
    logEvent("BOOKING_UPDATED_LOCAL_ONLY", optimisticBooking);

    return optimisticBooking;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);

    const payload = buildPayload();

    try {
      if (isEditMode) {
        await handleUpdateExistingBooking(payload);
      } else {
        await handleCreateBooking(payload);
      }

      resetForm();
    } catch (error) {
      console.error(error);
      logEvent(
        "BOOKING_FORM_SUBMIT_FAILED",
        { message: error.message },
        "error"
      );
      alert("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!selectedBooking) return;

    const cancelledVersion = {
      ...selectedBooking,
      status: "cancelled",
    };

    updateBooking(cancelledVersion);
    logEvent("BOOKING_CANCELLED_LOCAL_ONLY", {
      id: selectedBooking.id,
    });

    resetForm();
  };

  return (
    <div
      style={{
        padding: 16,
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: 16 }}>
        {isEditMode ? "Edit Booking" : "Create Booking"}
      </h3>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 12,
        }}
      >
        <input
          type="text"
          placeholder="Client Name"
          value={form.clientName}
          onChange={(e) => handleChange("clientName", e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Service"
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          style={inputStyle}
        />

        <select
          value={form.therapistId}
          onChange={(e) => handleChange("therapistId", e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Therapist</option>
          {therapists.map((therapist) => (
            <option key={therapist.id} value={therapist.id}>
              {therapist.name}
            </option>
          ))}
        </select>

        <select
          value={form.timeSlot}
          onChange={(e) => handleChange("timeSlot", e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Time</option>
          {TIME_SLOTS.map((slot, index) => (
            <option key={slot} value={index}>
              {slot}
            </option>
          ))}
        </select>

        <select
          value={form.duration}
          onChange={(e) => handleChange("duration", e.target.value)}
          style={inputStyle}
        >
          <option value={30}>30 mins</option>
          <option value={45}>45 mins</option>
          <option value={60}>60 mins</option>
          <option value={90}>90 mins</option>
          <option value={120}>120 mins</option>
        </select>

        <select
          value={form.status}
          onChange={(e) => handleChange("status", e.target.value)}
          style={inputStyle}
        >
          <option value="confirmed">Confirmed</option>
          <option value="checkin">Check-in</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <input
          type="text"
          placeholder="Notes"
          value={form.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          style={inputStyle}
        />

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="submit" disabled={submitting} style={buttonStyle}>
            {submitting ? "Saving..." : isEditMode ? "Update" : "Create"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={submitting}
            style={secondaryButtonStyle}
          >
            Clear
          </button>

          {isEditMode && (
            <button
              type="button"
              onClick={handleCancelBooking}
              disabled={submitting}
              style={dangerButtonStyle}
            >
              Cancel Booking
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  background: "#fff",
};

const buttonStyle = {
  padding: "10px 14px",
  border: "none",
  borderRadius: "8px",
  background: "#2563eb",
  color: "#fff",
  cursor: "pointer",
};

const secondaryButtonStyle = {
  padding: "10px 14px",
  border: "1px solid #d1d5db",
  borderRadius: "8px",
  background: "#fff",
  cursor: "pointer",
};

const dangerButtonStyle = {
  padding: "10px 14px",
  border: "none",
  borderRadius: "8px",
  background: "#dc2626",
  color: "#fff",
  cursor: "pointer",
};

export default BookingForm;