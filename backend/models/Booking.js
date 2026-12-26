
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    movieName: {
        type: String,
        required: true
    },
    rating: String,
    duration: String,
    selectedDate: {
        type: String,
        required: true
    },
    selectedTime: {
        type: String,
        required: true
    },
    selectedSeats: {
        type: [String],
        required: true
    },
    ticketPrice: {
        type: Number,
        default: 200
    },
    totalTickets: {
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
