

import React, { useEffect, useState } from 'react';
import AdminNavBar from './AdminNavBar';
import axios from 'axios';

export default function ShowAdminFoodOrder() {
  const [foodOrders, setFoodOrders] = useState([]);

  useEffect(() => {
    fetchFoodOrders();
  }, []);

  const fetchFoodOrders = () => {
    axios
      .get('http://localhost:8080/Hotel/FoodOrders/getfoodorders')
      .then((response) => setFoodOrders(response.data))
      .catch((error) => console.error('Error fetching food orders:', error));
  };

  const deleteFoodOrder = (foodOrderId) => {
    if (window.confirm('Are you sure you want to delete this food order?')) {
      axios
        .delete(`http://localhost:8080/Hotel/FoodOrders/${foodOrderId}`)
        .then(() => fetchFoodOrders())
        .catch((error) => console.error('Error deleting food order:', error));
    }
  };

  const updateStatus = (foodOrderId) => {
  const newStatus = prompt('Enter new status:');
  if (newStatus && newStatus.trim() !== '') {
    axios
      .put(
        `http://localhost:8080/Hotel/FoodOrders/status/${foodOrderId}`,
        newStatus.trim(), // ensure only plain text
        {
          headers: {
            'Content-Type': 'text/plain',
          },
        }
      )
      .then(() => {
        alert('Status updated successfully');
        fetchFoodOrders();
      })
      .catch((error) => {
        console.error('Error updating status:', error);
        alert('Failed to update status');
      });
  }
};


  return (
    <div>
      <AdminNavBar />
      <div className="container mt-4">
        <h3>Food Orders</h3>
        <table className="table table-bordered table-hover">
          <thead className="table-secondary">
            <tr>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>City</th>
              <th>State</th>
              <th>Order Time</th>
              <th>Payment Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {foodOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.customer_name || 'N/A'}</td>
                <td>{order.email || 'N/A'}</td>
                <td>{order.address || 'N/A'}</td>
                <td>{order.city || 'N/A'}</td>
                <td>{order.state || 'N/A'}</td>
                <td>{order.orderTime ? new Date(order.orderTime).toLocaleString() : 'N/A'}</td>
                <td>{order.paymentMethod || 'N/A'}</td>
                <td>{order.status || 'Pending'}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => deleteFoodOrder(order.id)}
                  >
                    Delete
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => updateStatus(order.id)}
                  >
                    Update Status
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
