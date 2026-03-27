import apiClient from "../../services/apiClient";

/* ---------- TIME HELPERS ---------- */

const convertTimeToSlot = (timeValue) => {
  if (!timeValue) return 0;

  const timeStr = String(timeValue).trim();

  if (timeStr.includes("AM") || timeStr.includes("PM")) {
    const [timePart, meridian] = timeStr.split(" ");
    let [hours, minutes] = timePart.split(":").map(Number);

    if (meridian === "PM" && hours !== 12) hours += 12;
    if (meridian === "AM" && hours === 12) hours = 0;

    return hours * 4 + Math.floor((minutes || 0) / 15);
  }

  const [hourStr = "0", minuteStr = "0"] = timeStr.split(":");
  const hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);

  return hour * 4 + Math.floor(minute / 15);
};

const slotToServiceAt = (slot) => {
  const totalMinutes = Number(slot || 0) * 15;
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, "0");
  const minutes = (totalMinutes % 60).toString().padStart(2, "0");

  const today = new Date();
  return `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")} ${hours}:${minutes}:00`;
};

/* ---------- NORMALIZE ---------- */

const normalizeSingleBookingItem = (booking, item) => {
  return {
    id: item?.id || booking?.id,
    bookingId: booking?.id,
    clientName: item?.customer_name || booking?.user?.name || "Client",
    service: item?.service || "Service",
    therapistId: ((item?.therapist_id || 1) % 8) + 1,
    timeSlot: convertTimeToSlot(item?.start_time),
    duration: Number(item?.duration || 60),
    status: (booking?.status || "Confirmed").toLowerCase(),
    notes: booking?.note || "",
  };
};

const normalizeBookings = (bookings) => {
  const result = [];

  for (const booking of bookings) {
    const groups = Object.values(booking?.booking_item || {});
    for (const items of groups) {
      for (const item of items) {
        result.push(normalizeSingleBookingItem(booking, item));
      }
    }
  }

  return result;
};

/* ---------- FETCH ---------- */

export const fetchBookingsAPI = async () => {
  const response = await apiClient.get("/bookings", {
    params: { pagination: 1 },
  });

  const raw =
    response?.data?.data?.list?.bookings ||
    response?.data?.data?.data?.list?.bookings ||
    [];

  return normalizeBookings(raw);
};

/* ---------- CREATE (optional) ---------- */

const buildCreateBookingPayload = (payload) => {
  const start = slotToServiceAt(payload.timeSlot);

  return {
    company: 1,
    source: "Walk-in",
    membership: 0,
    outlet: 1,
    booking_type: 1,
    service_at: start,
    customer: 229130,
    items: [
      {
        service: 1,
        therapist_id: payload.therapistId,
        duration: 60,
        start_time: start,
        quantity: 1,
        price: 0,
        customer_name: payload.clientName,
        item_number: 1,
      },
    ],
  };
};

export const createBookingAPI = async (payload) => {
  const apiPayload = buildCreateBookingPayload(payload);
  return apiClient.post("/bookings/create", apiPayload);
};

/* ---------- UPDATE / DELETE ---------- */

export const updateBookingAPI = async (id, payload) => {
  return apiClient.put(`/bookings/${id}`, payload);
};

export const cancelBookingAPI = async (payload) => {
  return apiClient.post("/bookings/item/cancel", payload);
};

export const deleteBookingAPI = async (id) => {
  return apiClient.delete(`/bookings/destroy/${id}`);
};