
import React, { useEffect, useState } from 'react';
import AdminNavBar from './AdminNavBar';
import axios from 'axios';

export default function ShowAdminorder() {
    const [bookings, setBookings] = useState([]);
    // const [setUpdateData] = useState({}); // bookingId => { status, payment }

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = () => {
        axios.get("http://localhost:8080/roombooking/findallbookings")
            .then(response => setBookings(response.data))
            .catch(error => console.error("Error fetching bookings:", error));
    };

   

    // Function to delete a booking
    const deleteBooking = (bookingId) => {
        if (window.confirm("Are you sure you want to delete this booking?")) {
            axios.delete(`http://localhost:8080/roombooking/delete/${bookingId}`)
                .then(() => fetchBookings()) // Reload the bookings after deletion
                .catch(error => console.error("Error deleting booking:", error));
        }
    };

    return (
        <div>
            <AdminNavBar />
            <div className="container mt-4">
                <h3>Room Booking Orders</h3>
                <table className="table table-bordered table-hover">
                    <thead className="table-secondary">
                        <tr>
                            <th>Customer Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>Room Type</th>
                            <th>Payment</th>
                            <th>Check-In</th>
                            <th>Check-Out</th>
                            <th>State</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td>{booking.name}</td>
                                <td>{booking.email}</td>
                                <td>{booking.mobile}</td>
                                <td>{booking.address}</td>
                                <td>{booking.city}</td>
                                <td>{booking.room?.roomType || 'N/A'}</td>
                                <td>{booking.payment || 'N/A'}</td>
                                <td>{booking.checkInDate || 'N/A'}</td>
                                <td>{booking.checkOutDate || 'N/A'}</td>
                                <td>{booking.state}</td>
                                <td>
                                    {/* Delete button */}
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteBooking(booking.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
