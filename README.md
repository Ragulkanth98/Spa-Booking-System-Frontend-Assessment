# Spa Booking System Frontend Assessment

## Overview
This project is a React-based spa booking calendar interface built for the frontend assessment.

It includes:
- Calendar booking board
- Booking create/edit/cancel flows
- Booking details sidebar
- Search and filter functionality
- Drag and drop booking movement
- Optimistic UI behavior for frontend interactions

## Tech Stack
- React
- Zustand
- Axios
- React DnD

## Architecture
The project uses a feature-based folder structure:

- `features/calendar` for calendar rendering and grid logic
- `features/bookings` for booking form, booking card, sidebar, and booking API
- `app/store.js` for centralized Zustand state
- `services/apiClient.js` for API communication
- `shared` for reusable utilities and components

## State Management
Zustand is used for centralized client-side state management:
- bookings
- therapists
- selected booking
- filters
- loading / error state

## Performance Strategy
The project uses:
- memoized derived booking lists
- booking map lookup for fast calendar cell rendering
- controlled re-renders with `React.memo`
- debounced search structure
- drag-and-drop updates with local state updates

## Features Implemented
- Calendar grid booking view
- Booking selection and details panel
- Booking create/edit/cancel
- Search and filters
- Drag and drop movement
- Logging hooks for booking actions

## Assumptions
- Therapist list is mocked for UI rendering
- Booking API required pagination
- Some backend create/update endpoints were unstable during integration, so local optimistic UI handling was used for reliable frontend demo behavior

## Running the Project
```bash
npm install
npm start