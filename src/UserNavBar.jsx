import React from 'react';
import { Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function UserNavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-secondary">
      <Link className="navbar-brand" to="/UserDashBord">
        Hotel Room & Food Order Service
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">

          <li className="nav-item">
            <Link className="nav-link" to="/UserDashBord">
              View Rooms
            </Link>
          </li>
 <li className="nav-item">
            <Link className="nav-link" to="/ViewUserFood">
             View Food 
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/MyRoomBooking">
              My Room Bookings
            </Link>
          </li>

          
          <li className="nav-item">
            <Link className="nav-link" to="/MyFoodOrders">
              My Food Orders
            </Link>
          </li>

        </ul>

        {/* <form className="d-flex me-4">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
          <button className="btn btn-outline-light" type="submit">Search</button>
        </form> */}

        {/* <Link to="/Cart" className="btn btn-outline-light me-3">
          <i className="fa fa-cart-arrow-down me-2"></i> Cart
        </Link> */}

        <Link to="/" className="btn btn-danger">
          Logout
        </Link>
      </div>
    </nav>
  );
}
