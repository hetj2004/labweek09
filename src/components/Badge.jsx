import React from "react";

export default function Badge({ label, value }) {
  return (
    <span className="badge">
      <strong>{label}:</strong> {value}
    </span>
  );
}
