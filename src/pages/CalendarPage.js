import React, { useCallback, useEffect } from "react";
import { useAppStore } from "../app/store";
import { fetchBookingsAPI } from "../features/bookings/bookingAPI";
import { loginAPI } from "../features/auth/authAPI";
import CalendarGrid from "../features/calendar/components/CalendarGrid";
import SidebarPanel from "../features/bookings/components/SidebarPanel";
import SearchBar from "../features/bookings/components/SearchBar";
import FilterBar from "../features/bookings/components/FilterBar";
import BookingForm from "../features/bookings/components/BookingForm";
import { logEvent } from "../shared/utils/logger";
import Loader from "../shared/components/Loader";
import InlineError from "../shared/components/InlineError";


const extractToken = (loginResponse) => {
  return loginResponse?.data?.data?.token?.token || "";
};

const mockTherapists = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: `Therapist ${index + 1}`,
  gender: index % 2 === 0 ? "female" : "male",
}));

const CalendarPage = () => {
  const setBookings = useAppStore((state) => state.setBookings);
  const setTherapists = useAppStore((state) => state.setTherapists);
  const setLoading = useAppStore((state) => state.setLoading);
  const setError = useAppStore((state) => state.setError);
  const loading = useAppStore((state) => state.loading);
  const error = useAppStore((state) => state.error);

  const initialize = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setTherapists(mockTherapists);

      const loginResponse = await loginAPI();
      console.log("loginResponse:", loginResponse);

      const token = extractToken(loginResponse);
      console.log("EXTRACTED TOKEN:", token);

      if (!token) {
        console.error("No valid token string found in login response");
        console.log(
          "LOGIN RESPONSE JSON:",
          JSON.stringify(loginResponse, null, 2)
        );
        throw new Error("Token not found in login response");
      }

      localStorage.setItem("access_token", token);

      const bookings = await fetchBookingsAPI();
      console.log("bookings:", bookings);

      setBookings(Array.isArray(bookings) ? bookings : []);
      logEvent("BOOKINGS_FETCHED", {
        count: Array.isArray(bookings) ? bookings.length : 0,
      });
    } catch (err) {
      console.error("Initialize failed:", err);
      setError("Failed to fetch bookings");
      logEvent(
        "BOOKINGS_FETCH_FAILED",
        {
          message: err?.message,
          response: err?.response?.data,
          status: err?.response?.status,
        },
        "error"
      );
    } finally {
      setLoading(false);
    }
  }, [setBookings, setTherapists, setLoading, setError]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <div className="page-shell">
      <div className="top-toolbar">
        <SearchBar />
        <FilterBar />
      </div>

      <InlineError message={error} onRetry={initialize} />

      <div className="content-shell">
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <BookingForm />
          {loading ? <Loader text="Loading bookings..." /> : <CalendarGrid />}
        </div>
        <SidebarPanel />
      </div>
    </div>
  );
};

export default CalendarPage;