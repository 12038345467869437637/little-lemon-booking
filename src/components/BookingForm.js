// src/components/BookingForm.js
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function BookingForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date());
  const [table, setTable] = useState("");
  const [guests, setGuests] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !table) return alert("Please fill all fields.");
    onSubmit({ name, date, table, guests });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Book a Table</h2>

      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} required />

      <label>Date & Time</label>
      <DatePicker
        selected={date}
        onChange={(d) => setDate(d)}
        showTimeSelect
        dateFormat="Pp"
      />

      <label>Number of Guests</label>
      <input
        type="number"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
      />

      <label>Select Table</label>
      <select value={table} onChange={(e) => setTable(e.target.value)} required>
        <option value="">-- Select --</option>
        {[1, 2, 3, 4, 5].map((t) => (
          <option key={t} value={`Table ${t}`}>
            Table {t}
          </option>
        ))}
      </select>

      <button type="submit">Confirm Booking</button>
    </form>
  );
}