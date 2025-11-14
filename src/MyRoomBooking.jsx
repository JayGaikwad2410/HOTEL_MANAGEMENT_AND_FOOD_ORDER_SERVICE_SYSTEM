

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserNavBar from './UserNavBar';

export default function MyRoomBooking() {
  const [formData, setFormData] = useState({
    roomId: '',
    name: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    checkInDate: '',
    checkOutDate: '',
    payment: ''
  });

  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const userdata = JSON.parse(localStorage.getItem("userdata"));
  const userId = userdata?.id;

  useEffect(() => {
    if (userId) {
      fetchRooms();
      fetchBookings();
    }
  }, [userId]);

  const fetchRooms = () => {
    axios.get('http://localhost:8080/hotel/getrooms')
      .then(res => setRooms(res.data))
      .catch(err => console.error('Error fetching rooms:', err));
  };

  const fetchBookings = () => {
    axios.get(`http://localhost:8080/roombooking/mybookings/${userId}`)
      .then(res => setBookings(res.data))
      .catch(err => console.error('Error fetching bookings:', err));
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.roomId || !formData.checkInDate || !formData.checkOutDate) {
      setMessage("⚠️ Please fill all required fields including dates.");
      return;
    }

    const bookingRequest = {
      ...formData,
      userId,
    };

    axios.post('http://localhost:8080/roombooking/addbooking', bookingRequest)
      .then(res => {
        setMessage("✅ Booking successful!");
        setFormData({
          roomId: '',
          name: '',
          email: '',
          mobile: '',
          address: '',
          city: '',
          state: '',
          checkInDate: '',
          checkOutDate: '',
          payment: ''
        });
        fetchBookings();
      })
      .catch(err => {
        console.error('Booking error:', err);
        setMessage("❌ Booking failed. Try again.");
      });
  };

  return (
    <div>
      <UserNavBar />
      <div className="container mt-4">
        <h2 className="fw-bold text-center text-primary mb-4">🏨 Room Booking Portal</h2>

        {message && (
          <div className="alert alert-info text-center shadow-sm">{message}</div>
        )}

        {/* Booking Form */}
        <div className="card shadow-lg border-0 mb-5">
          <div className="card-header bg-primary text-white fw-bold">
            Room Booking Form
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit} className="row g-3">
              {/* Room Selection */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Select Room</label>
                <select
                  name="roomId"
                  className="form-select shadow-sm"
                  value={formData.roomId}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose Room --</option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.roomType} - ₹{room.price}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name, Email, Mobile */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control shadow-sm"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control shadow-sm"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Mobile Number</label>
                <input
                  type="text"
                  name="mobile"
                  className="form-control shadow-sm"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Address, City, State */}
              <div className="col-12">
                <label className="form-label fw-semibold">Address</label>
                <input
                  type="text"
                  name="address"
                  className="form-control shadow-sm"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">City</label>
                <input
                  type="text"
                  name="city"
                  className="form-control shadow-sm"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">State</label>
                <input
                  type="text"
                  name="state"
                  className="form-control shadow-sm"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Check-in/out Dates */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Check-in Date</label>
                <input
                  type="date"
                  name="checkInDate"
                  className="form-control shadow-sm"
                  value={formData.checkInDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Check-out Date</label>
                <input
                  type="date"
                  name="checkOutDate"
                  className="form-control shadow-sm"
                  value={formData.checkOutDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Payment */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">Payment Method</label>
                <select
                  name="payment"
                  className="form-select shadow-sm"
                  value={formData.payment}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select Payment Method --</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>

              <div className="col-12 text-end">
                <button type="submit" className="btn btn-success px-4 shadow-sm">
                  Book Now
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Display Bookings */}
        <h3 className="fw-bold text-success mb-3 text-center">📋 My Room Bookings</h3>
        <div className="table-responsive shadow-lg rounded">
          <table className="table table-bordered table-hover align-middle mb-0">
            <thead className="table-dark text-center">
              <tr>
                <th>Room</th>
                <th>Price</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Payment</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {bookings.length > 0 ? (
                bookings.map((booking, idx) => (
                  <tr key={idx}>
                    <td>{booking.room?.roomType || 'N/A'}</td>
                    <td>₹{booking.room?.price || 'N/A'}</td>
                    <td>{booking.name}</td>
                    <td>{booking.email}</td>
                    <td>{booking.mobile}</td>
                    <td>{booking.checkInDate}</td>
                    <td>{booking.checkOutDate}</td>
                    <td>
                      <span className={`badge ${booking.payment === 'Online' ? 'bg-success' : 'bg-secondary'}`}>
                        {booking.payment || 'Pending'}
                      </span>
                    </td>
                    <td>{booking.address}</td>
                    <td>{booking.city}</td>
                    <td>{booking.state}</td>
                    <td>
                      <span className={`badge ${booking.status === 'Booked' ? 'bg-warning text-dark' : 'bg-success'}`}>
                        {booking.status || 'Booked'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="12" className="text-center text-muted py-3">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
