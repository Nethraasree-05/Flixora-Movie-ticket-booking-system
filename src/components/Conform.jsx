import Navbar from "./Navbar";
import Empty from "./Empty";

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../api";
import jsPDF from "jspdf";

function Conform() {
    const navigate = useNavigate();
    const location = useLocation();

    const { movie, selectedDate, selectedTime, selectedSeats } =
        location.state || {};

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!movie || !selectedSeats) {
        return <Empty text="No booking details found" />;
    }

    const price = selectedSeats.length * 200;

    const confirmBooking = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/bookings`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        movieName: movie.mname,
                        rating: movie.ratings,
                        duration: movie.duration,
                        selectedDate,
                        selectedTime,
                        selectedSeats
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Booking failed");
            }

            setBooking(data.booking);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const downloadTicket = () => {
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("FLIXORA - Movie Ticket", 20, 20);

        doc.setFontSize(14);
        doc.text(`Movie: ${movie.mname}`, 20, 40);
        doc.text(`Date: ${selectedDate}`, 20, 55);
        doc.text(`Timing: ${selectedTime}`, 20, 70);
        doc.text(`Seats: ${selectedSeats.join(", ")}`, 20, 85);
        doc.text(`Total Tickets: ${selectedSeats.length}`, 20, 100);
        doc.text(`Total Amount: Rs. ${price}`, 20, 115);

        doc.text(`Booking ID: ${booking._id}`, 20, 130);

        doc.save("FLIXORA-Ticket.pdf");
    };

    return (
        <div>
            <div className="main">
                <div className="flex">
                    <div className="top">

                        <Navbar />

                        {!booking ? (
                            <div className="success">
                                <h2>Ready to confirm your booking?</h2>

                                <button
                                    onClick={confirmBooking}
                                    disabled={loading}
                                >
                                    {loading ? "Saving..." : "Confirm Booking"}
                                </button>

                                {loading && <p>The server may take up to a minute to wake up.</p>}
                                {error && <p className="error">{error}</p>}
                            </div>
                        ) : (
                            <>
                                <div className="success">
                                    <div className="circle">
                                        <h1>✓</h1>
                                    </div>

                                    <h2>Booking successfully completed!</h2>
                                    <h2>Your ticket has been booked.</h2>
                                </div>

                                <div className="box">
                                    <div className="booking-details">
                                        <div className="right-content">
                                            <h2>Movie: {movie.mname}</h2>
                                            <hr />

                                            <p>Date: {selectedDate}</p>
                                            <p>Timing: {selectedTime}</p>
                                            <p>Selected Seats: {selectedSeats.join(", ")}</p>
                                            <p>Ticket Price: ₹200</p>
                                            <p>Total Tickets: {selectedSeats.length}</p>
                                            <p>Total Price: ₹{price}</p>
                                            <p>Booking ID: {booking._id}</p>

                                            <button onClick={() => navigate("/")}>
                                                Back to Home
                                            </button>

                                            <button onClick={downloadTicket}>
                                                Download Ticket
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Conform;
