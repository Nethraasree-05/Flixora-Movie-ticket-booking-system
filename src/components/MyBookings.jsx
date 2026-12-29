import Navbar from "./Navbar";

import { API_URL } from "../api";
import React, { useEffect, useState } from "react";
function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/bookings`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch bookings");
        }
        return response.json();
      })
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className="bookings">
        <h1>My Bookings</h1>
        {loading && <p>Loading bookings... the server may take up to a minute to wake up.</p>}
        {error && <p className="error">{error}. Please refresh and try again.</p>}
        {!loading && !error && bookings.length === 0 && <p>No bookings found.</p>}
        {bookings.map((booking) => (
          <div key={booking._id} className="ticket">
            <h2>{booking.movieName}</h2>
            <p>Booking ID: {booking._id}</p>
            <p>Date: {booking.selectedDate}</p>
            <p>Show Time: {booking.selectedTime}</p>
            <p>Seats: {booking.selectedSeats.join(", ")}</p>
            <p>Total Tickets: {booking.totalTickets}</p>
            <p>Total Amount: ₹{booking.totalAmount}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default MyBookings;
