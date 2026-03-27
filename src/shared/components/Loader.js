import React from "react";

const Loader = ({ text = "Loading..." }) => {
  return (
    <div
      style={{
        padding: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#4b5563",
      }}
    >
      {text}
    </div>
  );
};

export default Loader;