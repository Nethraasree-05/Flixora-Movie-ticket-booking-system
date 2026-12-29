import Navbar from "./Navbar";
import Empty from "./Empty";
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Timing() {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const location = useLocation();
    // today + next 3 days
    const dates = [0, 1, 2, 3].map((i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    });
    const movie = location.state?.movie;

    if (!movie) {
        return <Empty text="No movie selected" />;
    }

    return(
    
          <div className="total">
            <Navbar />
            <div className="top-left">
                
        <h2>Selected Movie</h2>
              </div>
              <div className="main-content">
                <div className="flex">
            <img src={movie.image} alt={movie.mname} width="200" />
             <div className="right-content">
            <h1>{movie.mname}</h1>
             
            <h4>Rating: {movie.ratings} | Duration: {movie.duration}</h4>
            
             
            <h3>Select Date</h3>
            <div className="bu">
           {dates.map((date) => (
    <button
        key={date}
        className={selectedDate === date ? "option-btn selected" : "option-btn"}
        onClick={() => setSelectedDate(date)}
    >
        {date}
    </button>
))}          </div>
            <h3>Select Timing</h3>
            <div className="bu">
           {["10:00 AM", "1:30 PM", "6:00 PM", "9:00 PM"].map((time) => (
    <button
        key={time}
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