
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Explore from "./components/Explore";
import Timing from "./components/Timing";
import Seat from "./components/Seat";
import Summary from "./components/Summary";
import Conform from "./components/Conform";
import MyBookings from "./components/MyBookings";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/timing" element={<Timing />} />
                <Route path="/seats" element={<Seat />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/conform" element={<Conform />} />
                 <Route path="/mybooking" element={<MyBookings />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
