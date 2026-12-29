
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Booking = require('./models/Booking');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error);
    });

// Home route
app.get('/', (req, res) => {
    res.send("FLIXORA Backend is Running!");
});

// Database health check
app.get('/api/health', (req, res) => {
    res.json({
        server: "Running",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Not Connected"
    });
});

// Save booking
app.post('/api/bookings', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                message: "Database is not connected"
            });
        }

        const {
            movieName,
            rating,
            duration,
            selectedDate,
            selectedTime,
            selectedSeats
        } = req.body;

        if (
            !movieName ||
            !selectedDate ||
            !selectedTime ||
            !Array.isArray(selectedSeats) ||
            selectedSeats.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide valid booking details"
            });
        }

        const ticketPrice = 200;
        const totalTickets = selectedSeats.length;
        const totalAmount = ticketPrice * totalTickets;

        const newBooking = new Booking({
            movieName,
            rating,
            duration,
            selectedDate,
            selectedTime,
            selectedSeats,
            ticketPrice,
            totalTickets,
            totalAmount
        });

        const savedBooking = await newBooking.save();

        res.status(201).json({
            message: "Booking saved successfully!",
            booking: savedBooking
        });

    } catch (error) {
        console.log("Booking Error:", error);

        res.status(500).json({
            message: "Booking failed",
            error: error.message
        });
    }
});

// Get all bookings
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find().sort({
            createdAt: -1
        });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch bookings"
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
