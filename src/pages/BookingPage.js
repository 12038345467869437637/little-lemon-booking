import React, { useState } from "react";
import "./BookingPage.css";

export default function BookingPage() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [table, setTable] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const tables = [1, 2, 3, 4, 5, 6];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Validation
    if (!name || !date || !time || !table) {
      setError("Please fill in all fields.");
      return;
    }
    const selectedDate = new Date(date + "T" + time);
    if (selectedDate < new Date()) {
      setError("Booking date/time must be in the future.");
      return;
    }

    // Save booking to localStorage
    const newBooking = { name, date, time, table };
    const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    existingBookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(existingBookings));

    // Reset form
    setName("");
    setDate("");
    setTime("");
    setTable("");
    setSuccess("Booking confirmed!");
  };

  return (
    <div className="booking-container">
      <h1>Book a Table</h1>
      <form onSubmit={handleSubmit} className="booking-form">
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Date:
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>

        <label>
          Time:
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />
        </label>

        <label>
          Table:
          <select
            value={table}
            onChange={(e) => setTable(e.target.value)}
            required
          >
            <option value="">Select a table</option>
            {tables.map((t) => (
              <option key={t} value={t}>
                Table {t}
              </option>
            ))}
          </select>
        </label>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
}
