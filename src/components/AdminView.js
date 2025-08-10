// src/components/AdminView.js
import React, { useEffect, useState } from "react";

export default function AdminView() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(saved);
  }, []);

  return (
    <div className="admin-view">
      <h2>Admin - All Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date/Time</th>
              <th>Guests</th>
              <th>Table</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={i}>
                <td>{b.name}</td>
                <td>{new Date(b.date).toLocaleString()}</td>
                <td>{b.guests}</td>
                <td>{b.table}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
