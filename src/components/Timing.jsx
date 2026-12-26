import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./Timing.css";
import { useNavigate } from "react-router-dom";
function Timing() {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const location = useLocation();
    const movie = location.state?.movie;

    if (!movie) {
        return <h2>No movie selected</h2>;
    }

    return(
    
          <div className="total">
            <h2 className="queen">FLIXORA</h2>
            <div className="top-left">
                
        <h2>Selected Movie</h2>
              </div>
              <div className="main-content">
                <div className="flex">
            <img src={movie.image} alt={movie.mname} width="200" />
             <div className="right-content">
            <h1>{movie.mname}</h1>
             
            <h4>Rating: {movie.ratings}|Duration: {movie.duration}</h4>
            
             
            <h3>Select Date</h3>
            <div className="bu">
           {["Dec 2", "Dec 3", "Dec 4", "Dec 5"].map((date) => (
    <button
        className={selectedDate === date ? "option-btn selected" : "option-btn"}
        onClick={() => setSelectedDate(date)}
    >
        {date}
    </button>
))}          </div>
            <br />  <br />
            <h3>Select Timing</h3>
            <div className="bu">
           {["10:00 AM", "1:30 PM", "6:00 PM", "9:00 PM"].map((time) => (
    <button
        className={selectedTime === time ? "option-btn selected" : "option-btn"}
        onClick={() => setSelectedTime(time)}
    >
        {time}
    </button>
))}      </div>
            
            </div>
            
            </div>
            <div className="proceed">
            <button
    disabled={!selectedDate || !selectedTime}
    onClick={() => navigate("/seats", {
        state: {
            movie: movie,
            selectedDate: selectedDate,
            selectedTime: selectedTime
        }
    })}
>
    Proceed
</button>
            </div>
            </div>
            
          </div>
    )
}
export default Timing;