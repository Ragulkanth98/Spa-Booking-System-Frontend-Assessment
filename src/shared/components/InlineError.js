import React from "react";

const InlineError = ({ message, onRetry }) => {
  if (!message) return null;

  return (
    <div
      style={{
        margin: 12,
        padding: 12,
        borderRadius: 8,
        border: "1px solid #fecaca",
        background: "#fef2f2",
        color: "#991b1b",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <span>{message}</span>
      {onRetry ? (
        <button
          onClick={onRetry}
          style={{
            padding: "8px 12px",
            border: "none",
            borderRadius: 8,
            background: "#dc2626",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      ) : null}
    </div>
  );
};

export default InlineError;