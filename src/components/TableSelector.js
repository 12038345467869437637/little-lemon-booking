// src/components/TableSelector.js
import React from "react";

export default function TableSelector({ selected, onSelect }) {
  const tables = [1, 2, 3, 4, 5];
  return (
    <div className="table-selector">
      {tables.map((t) => (
        <div
          key={t}
          className={`table-card ${selected === t ? "selected" : ""}`}
          onClick={() => onSelect(t)}
        >
          Table {t}
        </div>
      ))}
    </div>
  );
}
