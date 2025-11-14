


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserNavBar from './UserNavBar';

const MyFoodOrders = () => {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [form, setForm] = useState({
    customer_name: '',
    address: '',
    city: '',
    state: '',
    email: '',
    mobile: '',
    paymentMethod: 'CASH',
    orderTime: '',
  });

  const getFoodName = (food) => food.food_name ?? food.foodName ?? food.name ?? 'Unknown';
  const formatTime = (time) => (time ? new Date(time).toLocaleString() : '');

  const fetchFoods = async () => {
    try {
      const res = await axios.get('http://localhost:8080/hotel/getfoods');
      setFoods(res.data);
    } catch (err) {
      console.error('Error fetching foods:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:8080/Hotel/FoodOrders/getfoodorders');
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  useEffect(() => {
    fetchFoods();
    fetchOrders();
  }, []);

  const handleOrderClick = (food) => {
    setSelectedFood(food);
    setForm((prev) => ({ ...prev, orderTime: new Date().toISOString() }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCloseForm = () => {
    setSelectedFood(null);
    setForm({
      customer_name: '',
      address: '',
      city: '',
      state: '',
      email: '',
      mobile: '',
      paymentMethod: 'CASH',
      orderTime: '',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFood) return;
    const payload = {
      customer_name: form.customer_name,
      address: form.address,
      city: form.city,
      state: form.state,
      email: form.email,
      mobile: form.mobile,
      paymentMethod: form.paymentMethod,
      orderTime: form.orderTime,
      status: 'Pending', // 👈 Default set here
      foodId: selectedFood.id,
    };
    try {
      await axios.post('http://localhost:8080/Hotel/FoodOrders/addfoodorders', payload);
      alert('✅ Order placed successfully!');
      handleCloseForm();
      fetchOrders();
    } catch (err) {
      console.error('Error placing order:', err);
      alert('❌ Failed to place order!');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <UserNavBar />
      <h2 style={{ color: '#2c3e50', marginBottom: '15px' }}>🍔 Available Foods</h2>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          marginBottom: '20px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <thead style={{ backgroundColor: '#3498db', color: 'white' }}>
          <tr>
            <th style={{ padding: '10px' }}>Name</th>
            <th style={{ padding: '10px' }}>Price</th>
            <th style={{ padding: '10px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {foods.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '15px' }}>
                No foods available
              </td>
            </tr>
          ) : (
            foods.map((food) => (
              <tr key={food.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{getFoodName(food)}</td>
                <td style={{ padding: '10px' }}>₹{food.price}</td>
                <td style={{ padding: '10px' }}>
                  <button
                    onClick={() => handleOrderClick(food)}
                    style={{
                      backgroundColor: '#27ae60',
                      color: 'white',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                    }}
                  >
                    Order
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {selectedFood && (
        <div
          style={{
            marginTop: 20,
            padding: 20,
            border: '1px solid #ccc',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9',
            maxWidth: '500px',
          }}
        >
          <h3 style={{ color: '#2c3e50' }}>Order: {getFoodName(selectedFood)}</h3>
          <form onSubmit={handleSubmit}>
            <input
              name="customer_name"
              value={form.customer_name}
              onChange={handleChange}
              placeholder="Customer Name"
              required
              style={inputStyle}
            />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
              style={inputStyle}
            />
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="City"
              required
              style={inputStyle}
            />
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="State"
              required
              style={inputStyle}
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              style={inputStyle}
            />
            <input
              name="mobile"
              type="tel"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Mobile"
              required
              style={inputStyle}
            />
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              style={{ ...inputStyle, cursor: 'pointer' }}
            >
              <option value="CASH">Cash</option>
              <option value="CARD">Card</option>
              <option value="UPI">UPI</option>
            </select>

            <label style={{ display: 'block', margin: '10px 0' }}>
              Order Time:
              <input
                name="orderTime"
                value={formatTime(form.orderTime)}
                disabled
                style={{ ...inputStyle, backgroundColor: '#eee' }}
              />
            </label>

            <div style={{ marginTop: '15px' }}>
              <button
                type="submit"
                style={{
                  backgroundColor: '#2980b9',
                  color: 'white',
                  border: 'none',
                  padding: '10px 15px',
                  borderRadius: '6px',
                  marginRight: '10px',
                  cursor: 'pointer',
                }}
              >
                Submit Order
              </button>
              <button
                type="button"
                onClick={handleCloseForm}
                style={{
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  padding: '10px 15px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <hr style={{ margin: '30px 0' }} />

      <h2 style={{ color: '#2c3e50', marginBottom: '15px' }}>📦 All Food Orders</h2>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        }}
      >
        <thead style={{ backgroundColor: '#8e44ad', color: 'white' }}>
          <tr>
            <th style={{ padding: '10px' }}>Food</th>
            <th style={{ padding: '10px' }}>Customer</th>
            <th style={{ padding: '10px' }}>Address</th>
            <th style={{ padding: '10px' }}>Time</th>
            <th style={{ padding: '10px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '15px' }}>
                No orders found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{getFoodName(order.food)}</td>
                <td style={{ padding: '10px' }}>{order.customer_name}</td>
                <td style={{ padding: '10px' }}>
                  {order.address}, {order.city}, {order.state}
                </td>
                <td style={{ padding: '10px' }}>{formatTime(order.orderTime)}</td>
                <td
                  style={{
                    padding: '10px',
                    fontWeight: 'bold',
                    color: order.status === 'Pending' ? '#e67e22' : '#27ae60',
                  }}
                >
                  {order.status || 'Pending'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

// 🎨 Common input style
const inputStyle = {
  width: '100%',
  padding: '8px',
  margin: '8px 0',
  borderRadius: '6px',
  border: '1px solid #ccc',
};

export default MyFoodOrders;


