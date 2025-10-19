import React from "react";

export default function InfoCard({ title, items }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <ul>
        {items.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ul>
    </div>
  );
}
