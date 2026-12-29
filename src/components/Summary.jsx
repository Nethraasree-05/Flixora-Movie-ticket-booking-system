import Navbar from "./Navbar";
import Empty from "./Empty";
import React from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import popcorn from "../images/popcorn.png";
function Summary(){
    const location = useLocation();
      const navigate = useNavigate();
    const { movie, selectedDate, selectedTime, selectedSeats } = location.state || {};
        if (!movie || !selectedSeats) {
        return <Empty text="No booking details found" />;
    }
    const price = selectedSeats.length * 200;

    return(
        
        <div className="main">
            <Navbar />
            <div className="flex">
          <div className="top">
            <div className="box">
            <div className="booking-details">
                <img src={movie.image} alt={movie.mname} width="250" />
                <div className="right-content">
                    <div className="name">
                <h2>Movie: {movie.mname}</h2>
                 <hr />
                </div>
                <div className="not-name">
                <p>Date: {selectedDate}</p>
                <p>Timing: {selectedTime}</p>
                <p>Selected Seats: {selectedSeats.join(", ")} </p>
                </div>
                <div className="price">
                <p>Ticket Price: ₹200</p>
                <p>Total Ticket: {selectedSeats.length}</p>
                <hr />
                <p>Total Price: ₹{price} </p>
                </div>
                </div>
            </div>
            </div>
          </div>
              <div className="conform">
                <img src={popcorn} alt="Popcorn" />
                <p>Ready to Book</p>
                <p>confirm your</p>
                <p>Booking to get</p>
                <p>your tickets</p>
                <button onClick={() => navigate("/conform", {
    state: {
        movie,
        selectedDate,
        selectedTime,
        selectedSeats,
        price
    }
})}>
    Confirm Booking
</button>
              </div>
              </div>
        </div>
    )
}
export default Summary;