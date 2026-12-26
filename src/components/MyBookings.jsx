
import React, { useEffect, useState } from "react";
import "./MyBookings.css";
function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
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

  if (loading) return <h2>Loading bookings...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div style={{
      background: "hsl(90,17%,9%)",
      color: "white",
      minHeight: "100vh",
      padding: "30px"
    }}>
      <h1 style={{ color: "#C9A227", textAlign: "center" }}>
        My Bookings
      </h1>

      {bookings.length === 0 ? (
        <p style={{ textAlign: "center" }}>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking._id}
            style={{
              border: "1px solid #C9A227",
              borderRadius: "12px",
              padding: "20px",
              margin: "20px auto",
              maxWidth: "600px"
            }}
          >
            <h2>{booking.movieName}</h2>
            <p>Booking ID: {booking._id}</p>
            <p>Date: {booking.selectedDate}</p>
            <p>Show Time: {booking.selectedTime}</p>
            <p>Seats: {booking.selectedSeats.join(", ")}</p>
            <p>Total Tickets: {booking.totalTickets}</p>
            <p>Total Amount: ₹{booking.totalAmount}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;
