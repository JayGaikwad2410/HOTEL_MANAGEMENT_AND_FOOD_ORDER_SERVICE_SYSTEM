
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminNavBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // You can clear any auth data here
    localStorage.clear();
    navigate('/'); // Redirect to login after logout
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/AdminDashBord">Admin Home</a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="/AdminDashBord">Room Dashboard</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="/ViewAdminFood">Food Dashboard</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/AddRoom">Add Rooms</a>
            </li>
             <li className="nav-item">
              <a className="nav-link" href="/AddFood">Add Food</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/ShowAdminFoodOrder">Manage Food Orders</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/ShowAdminorder">Manage Room Orders</a>
            </li>
          </ul>
          <div className="d-flex">
            <button
              className="btn btn-outline-danger me-3"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavBar;
