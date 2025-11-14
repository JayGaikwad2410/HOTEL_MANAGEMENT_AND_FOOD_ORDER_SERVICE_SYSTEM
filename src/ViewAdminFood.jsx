import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AdminNavBar from './AdminNavBar';
import { Routes, Route } from 'react-router-dom';
import AddFood from './AddFood'; // Assuming AddFood component exists

export default function ViewAdminFood() {
  const [foods, setFoods] = useState([]);
  const [id, setId] = useState(null);
  const [foodName, setFoodName] = useState('');
  const [foodType, setFoodType] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [available, setAvailable] = useState(true);
  const [showUpdateForm, setShowUpdateForm] = useState(false);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = () => {
    axios.get('http://localhost:8080/hotel/getfoods')
      .then(res => {
        const updatedFoods = res.data.map(food => ({
          ...food,
          available: food.available === true || food.available === 'true',
        }));
        setFoods(updatedFoods);
      })
      .catch(err => console.log("Error: " + err));
  };

  const deleteFood = (id) => {
    axios.delete(`http://localhost:8080/hotel/deletefood/${id}`)
      .then(() => {
        alert("Food item deleted successfully!");
        setFoods(foods.filter(food => food.id !== id));
      })
      .catch(err => console.log("Error: " + err));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageUrl(file.name); // Just the filename; public/IMG/ will be used in rendering
    }
  };

  const showUpdate = (food) => {
    setShowUpdateForm(true);
    setId(food.id);
    setFoodName(food.foodName);
    setFoodType(food.foodType);
    setPrice(food.price);
    setAvailable(food.available);
    setImageUrl(food.img || '');
  };

  const updateFood = (e) => {
    e.preventDefault();
    const updatedFood = {
      foodName,
      foodType,
      price,
      available,
      img: imageUrl, // match backend field
    };

    axios.put(`http://localhost:8080/hotel/updatefood?id=${id}`, updatedFood)
      .then(() => {
        alert("Food item updated successfully!");
        setShowUpdateForm(false);
        fetchFoods();
      })
      .catch(err => console.log("Error: " + err));
  };

  return (
    <div>
      <AdminNavBar />
      <Routes>
        <Route path="/addfood" element={<AddFood />} />
      </Routes>

      <div className="container mt-4">
        <h2 className="text-center text-primary mb-4">Food Management</h2>

        <div className="row">
          {foods.map((food) => (
            <div className="col-md-4 mb-4" key={food.id}>
              <div className="card shadow-lg border-0 h-100">
                <img
                  src={food.img ? `/IMG/${food.img}` : '/IMG/default-food.jpg'}
                  className="card-img-top"
                  alt="Food"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{food.foodName}</h5>
                  <p className="card-text">🍽️ Type: <strong>{food.foodType}</strong></p>
                  <p className="card-text">💰 Price: <strong>₹{food.price}</strong></p>
                  <p className="card-text">📋 Status: <strong>{food.available ? 'Available' : 'Not Available'}</strong></p>
                  <div className="d-flex justify-content-between">
                    <button className="btn btn-danger btn-sm" onClick={() => deleteFood(food.id)}>🗑️ Delete</button>
                    <button className="btn btn-warning btn-sm" onClick={() => showUpdate(food)}>✏️ Update</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {showUpdateForm && (
          <div className="card mt-5 p-4 shadow-sm">
            <h4 className="mb-3">Update Food</h4>
            <form onSubmit={updateFood}>
              <div className="form-group mb-2">
                <label>Food Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                />
              </div>
              <div className="form-group mb-2">
                <label>Food Type</label>
                <input
                  type="text"
                  className="form-control"
                  value={foodType}
                  onChange={(e) => setFoodType(e.target.value)}
                />
              </div>
              <div className="form-group mb-2">
                <label>Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div className="form-group mb-2">
                <label>Status</label>
                <select
                  className="form-control"
                  value={available.toString()}
                  onChange={(e) => setAvailable(e.target.value === 'true')}
                >
                  <option value="true">Available</option>
                  <option value="false">Not Available</option>
                </select>
              </div>
              <div className="form-group mb-3">
                <label>Image Upload</label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImage}
                />
                {imageUrl && (
                  <div className="mt-2">
                    <strong>Selected Image:</strong> {imageUrl}
                  </div>
                )}
              </div>
              <button type="submit" className="btn btn-success">Update Food</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
