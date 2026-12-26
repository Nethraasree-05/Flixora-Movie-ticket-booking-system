import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Seat.css";
import { useNavigate } from "react-router-dom";
function Seat() {
    
    const location = useLocation();
    const navigate = useNavigate();
    const { movie, selectedDate, selectedTime } = location.state || {};

    const [selectedSeats, setSelectedSeats] = useState([]);

    const bookedSeats = ["A3", "A4", "B5", "C2", "D6"];

    const rows = ["A", "B", "C", "D", "E"];
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

    const toggleSeat = (seat) => {

        if (bookedSeats.includes(seat)) return;

        setSelectedSeats((prev) =>
            prev.includes(seat)
                ? prev.filter((s) => s !== seat)
                : [...prev, seat]
        );
    };

    const price = 150;
    const total = selectedSeats.length * price;

    if (!movie) {
        return <h2>No booking details found</h2>;
    }

    return (
        <div className="seat-page">

            <h2 className="queen">FLIXORA</h2>

            <div className="booking-details">
                <img src={movie.image} alt={movie.mname} width="250" />
                <div className="right-content">
                <h2>{movie.mname}</h2>
                <p>Date: {selectedDate}</p>
                <p>Timing: {selectedTime}</p>
                </div>
            </div>

            <h2>Select Your Seats</h2>

            <div className="screen">
                SCREEN 
            </div>

            <div className="seat-layout">

                {rows.map((row) => (
                    <div className="seat-row" key={row}>

                        <span className="row-name">{row}</span>

                        {numbers.map((num) => {

                            const seat = `${row}${num}`;

                            return (
                                <button
                                    key={seat}
                                    className={`seat ${
                                        bookedSeats.includes(seat)
                                            ? "booked"
                                            : selectedSeats.includes(seat)
                                            ? "selected"
                                            : "available"
                                    }`}
                                    disabled={bookedSeats.includes(seat)}
                                    onClick={() => toggleSeat(seat)}
                                >
                                    {num}
                                </button>
                            );
                        })}

                    </div>
                ))}

            </div>

            <div className="seat-legend">
                <span>🟨 Available</span>
                <span>⬜ Booked</span>
                <span>🟩 Selected</span>
            </div>

            <div className="seat-info">

              

                <p>Selected Seats: {selectedSeats.join(", ") || "None"}</p>

               
             <div className="proceed">
                <button
    disabled={selectedSeats.length === 0}
    onClick={() => navigate("/summary", {
        state: {
            movie: movie,
            selectedDate: selectedDate,
            selectedTime: selectedTime,
            selectedSeats: selectedSeats
        }
    })}
>
    Next
</button>
             </div>
                

            </div>

        </div>
    );
}

export default Seat;