import React from "react";
import CalendarPage from "./pages/CalendarPage";
import ErrorBoundary from "./shared/components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <CalendarPage />
    </ErrorBoundary>
  );
}

export default App;
