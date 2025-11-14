
import React, { useState } from 'react';
import axios from 'axios';
import AdminNavBar from './AdminNavBar';

export default function AddFood() {
  const [foodName, setFoodName] = useState('');
  const [foodType, setFoodType] = useState('');
  const [price, setPrice] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [available, setAvailable] = useState(true);

  // Handle image file input
  const handleImage = (e) => {
    setImageFile(e.target.files[0]);
  };

  // Handle form submission
  const addFood = (event) => {
    event.preventDefault();

    // Check if all fields are filled
    if (!foodName || !foodType || !price || !imageFile) {
      alert("Please fill in all fields and select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("foodName", foodName);
    formData.append("foodType", foodType);
    formData.append("price", price);
    formData.append("available", available);  // send availability as a boolean
    formData.append("img", imageFile);       // image field

    axios.post('http://localhost:8080/hotel/addfood', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(() => {
      alert("Food item added successfully!");
      // Reset form state after success
      setFoodName('');
      setFoodType('');
      setPrice('');
      setImageFile(null);
      setAvailable(true);
    })
    .catch((error) => {
      console.error("Error occurred: ", error);
      alert("Error while adding food. Check server logs.");
    });
  };

  return (
    <div>
      <AdminNavBar />
      <div className="form-container p-4">
        <h3 className="mb-3">Add New Food Item</h3>
        <form onSubmit={addFood} className="form">

          <div className="mb-3">
            <label>Food Name</label>
            <select
              className="form-select"
              value={foodName}
              onChange={(e) => setFoodName(e.target.value)}
              required
            >
              <option value="">-- Select Food --</option>
              <option value="Ice Cream">Ice Cream</option>
              <option value="Pancakes">Pancakes</option>
              <option value="Salad">Salad</option>
              <option value="Fruits">Fruits</option>
              <option value="Veg Burger">Veg Burger</option>
              <option value="Pizza">Pizza</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Noodles">Noodles</option>
              <option value="Cold Coffee">Cold Coffee</option>
              <option value="Lemonade">Lemonade</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Food Type</label>
            <select
              className="form-select"
              value={foodType}
              onChange={(e) => setFoodType(e.target.value)}
              required
            >
              <option value="">-- Select Type --</option>
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snacks">Snacks</option>
              <option value="Drinks">Drinks</option>
              <option value="Dessert">Dessert</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Price</label>
            <input
              type="number"
              className="form-control"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Available</label>
            <select
              className="form-select"
              value={available}
              onChange={(e) => setAvailable(e.target.value === 'true')}
            >
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Image</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImage}
              required
            />
          </div>

          <button type="submit" className="btn btn-outline-success">
            Add Food
          </button>
        </form>
      </div>
    </div>
  );
}
