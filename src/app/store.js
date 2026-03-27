import { create } from "zustand";

export const useAppStore = create((set) => ({
  bookings: [],
  therapists: [],
  selectedBooking: null,
  searchTerm: "",
  filters: {
    status: "all",
    therapistId: "all",
  },
  loading: false,
  error: null,

  setBookings: (bookings) => set({ bookings }),
  setTherapists: (therapists) => set({ therapists }),
  setSelectedBooking: (booking) => set({ selectedBooking: booking }),
  setSearchTerm: (searchTerm) => set({ searchTerm }),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  addBooking: (booking) =>
    set((state) => ({
      bookings: [...state.bookings, booking],
    })),

  replaceTempBooking: (tempId, nextBooking) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === tempId ? { ...booking, ...nextBooking } : booking
      ),
    })),

  updateBooking: (updatedBooking) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === updatedBooking.id ? updatedBooking : booking
      ),
      selectedBooking:
        state.selectedBooking?.id === updatedBooking.id
          ? updatedBooking
          : state.selectedBooking,
    })),

  rollbackBooking: (bookingSnapshot) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === bookingSnapshot.id ? bookingSnapshot : booking
      ),
      selectedBooking:
        state.selectedBooking?.id === bookingSnapshot.id
          ? bookingSnapshot
          : state.selectedBooking,
    })),

  removeBooking: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.filter((booking) => booking.id !== bookingId),
      selectedBooking:
        state.selectedBooking?.id === bookingId ? null : state.selectedBooking,
    })),
}));