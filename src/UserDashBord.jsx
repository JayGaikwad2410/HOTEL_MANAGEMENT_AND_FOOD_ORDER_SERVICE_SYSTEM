
import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';
import UserNavBar from './UserNavBar';

export default function UserDashBord() {
  const [rooms, setRooms] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const fetchRooms = () => {
    axios.get('http://localhost:8080/hotel/getrooms')
      .then((response) => {
        setRooms(response.data);
      })
      .catch((error) => {
        console.error("Error fetching rooms: " + error);
      });
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div>
      <UserNavBar />
      <div className='container'>
        <h1 className="text-center text-danger mt-4" style={{ fontSize: "40px" }}>Available Rooms</h1>
        <div className='row'>
          {rooms.map((room) => (
            <div className='col-4' key={room.id}>
              <div className="card" style={{ width: "18rem" }}>
                <img
                  src={room.img ? `/IMG/${room.img}` : '/IMG/default-room.jpg'}
                  className="card-img-top"
                  alt="Room"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title text-center">{room.roomType}</h5>
                  <p>Room Number: <strong>{room.roomNumber}</strong></p>
                  <p>Price per Night: <strong>₹{room.price}</strong></p>
                  <p>Size: <strong>{room.size} sq.ft</strong></p>
                  <div className='d-flex justify-content-between'>
                    <button
                      className="btn btn-outline-success"
                      style={{ backgroundColor: 'green', color: 'white' }}
                      onClick={() => addToCart(room)}
                    >
                      <i className="fa fa-cart-arrow-down" style={{ fontSize: "25px", paddingRight: "8px" }}></i>
                      Add to Cart
                    </button>
                    <button
                      className='btn btn-warning'
                      onClick={() => navigate('/MyRoomBooking', { state: room })}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
