
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminNavBar from './AdminNavBar';
import { Routes, Route } from 'react-router-dom';
import AddRoom from './AddRoom';

export default function AdminDashboard() {
    const [rooms, setRooms] = useState([]);
    const [id, setId] = useState(null);
    const [roomType, setRoomType] = useState('');
    const [roomNumber, setRoomNumber] = useState('');
    const [price, setPrice] = useState('');
    const [size, setSize] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [available, setAvailable] = useState(false);
    const [showUpdateForm, setShowUpdateForm] = useState(false);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = () => {
        axios.get('http://localhost:8080/hotel/getrooms')
            .then(res => {
                const updatedRooms = res.data.map(room => ({
                    ...room,
                    available: room.available === true || room.available === 'true',
                }));
                setRooms(updatedRooms);
            })
            .catch(err => console.log("Error: " + err));
    };

    const deleteRoom = (id) => {
        axios.delete(`http://localhost:8080/hotel/deleteroom/${id}`)
            .then(() => {
                alert("Room deleted successfully!");
                setRooms(rooms.filter(room => room.id !== id));
            })
            .catch(err => console.log("Error: " + err));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageUrl(file.name); // Just the filename; public/IMG/ will be used in rendering
        }
    };

    const showUpdate = (room) => {
        setShowUpdateForm(true);
        setId(room.id);
        setRoomType(room.roomType);
        setRoomNumber(room.roomNumber);
        setPrice(room.price);
        setSize(room.size);
        setAvailable(room.available);
        setImageUrl(room.img || '');
    };

    const updateRoom = (e) => {
        e.preventDefault();
        const updatedRoom = {
            roomType,
            roomNumber,
            price,
            size,
            available,
            img: imageUrl, // match backend field
        };

        axios.put(`http://localhost:8080/hotel/updateroom?id=${id}`, updatedRoom)
            .then(() => {
                alert("Room updated successfully!");
                setShowUpdateForm(false);
                fetchRooms();
            })
            .catch(err => console.log("Error: " + err));
    };

    return (
        <div>
            <AdminNavBar />
            <Routes>
                <Route path="/addroom" element={<AddRoom />} />
            </Routes>

            <div className="container mt-4">
                <h2 className="text-center text-primary mb-4">Room Management</h2>

                <div className="row">
                    {rooms.map((room) => (
                        <div className="col-md-4 mb-4" key={room.id}>
                            <div className="card shadow-lg border-0 h-100">
                                <img
                                    src={room.img ? `/IMG/${room.img}` : '/IMG/default-room.jpg'}
                                    className="card-img-top"
                                    alt="Room"
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title text-primary">{room.roomType}</h5>
                                    <p className="card-text">🛏️ Room Number: <strong>{room.roomNumber}</strong></p>
                                    <p className="card-text">💰 Price: <strong>₹{room.price}</strong></p>
                                    <p className="card-text">📏 Size: <strong>{room.size} sq.ft.</strong></p>
                                    <p className="card-text">📋 Status: <strong>{room.available ? 'Available' : 'Unavailable'}</strong></p>
                                    <div className="d-flex justify-content-between">
                                        <button className="btn btn-danger btn-sm" onClick={() => deleteRoom(room.id)}>🗑️ Delete</button>
                                        <button className="btn btn-warning btn-sm" onClick={() => showUpdate(room)}>✏️ Update</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {showUpdateForm && (
                    <div className="card mt-5 p-4 shadow-sm">
                        <h4 className="mb-3">Update Room</h4>
                        <form onSubmit={updateRoom}>
                            <div className="form-group mb-2">
                                <label>Room Type</label>
                                <input type="text" className="form-control" value={roomType} onChange={(e) => setRoomType(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label>Room Number</label>
                                <input type="text" className="form-control" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label>Price</label>
                                <input type="text" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label>Size (sq.ft.)</label>
                                <input type="text" className="form-control" value={size} onChange={(e) => setSize(e.target.value)} />
                            </div>
                            <div className="form-group mb-2">
                                <label>Status</label>
                                <select
                                    className="form-control"
                                    value={available.toString()}
                                    onChange={(e) => setAvailable(e.target.value === 'true')}
                                >
                                    <option value="true">Available</option>
                                    <option value="false">Unavailable</option>
                                </select>
                            </div>
                            <div className="form-group mb-3">
                                <label>Image Upload</label>
                                <input type="file" accept="image/*" className="form-control" onChange={handleImage} />
                                {imageUrl && (
                                    <div className="mt-2">
                                        <strong>Selected Image:</strong> {imageUrl}
                                    </div>
                                )}
                            </div>
                            <button type="submit" className="btn btn-success">Update Room</button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}
