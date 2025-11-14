import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserNavBar from './UserNavBar';
import { useNavigate } from 'react-router-dom';
import './ViewUserFood.css'; // Assuming you add the custom CSS here

export default function ViewUserFood() {
  const [foods, setFoods] = useState([]);
  const navigate = useNavigate();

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

  const handleOrder = (foodId) => {
    navigate(`/MyFoodOrders`);
  };

  return (
    <div>
      <UserNavBar />

      <div className="container mt-5">
        <h2 className="text-center text-success mb-4">Available Foods</h2>

        <div className="row">
          {foods.map((food) => (
            <div className="col-md-4 mb-4" key={food.id}>
              <div className="card shadow-lg border-0 food-card">
                <img
                  src={food.img ? `/IMG/${food.img}` : '/IMG/default-food.jpg'}
                  className="card-img-top food-image"
                  alt="Food"
                />
                <div className="card-body">
                  <h5 className="card-title text-primary">{food.foodName}</h5>
                  <p className="card-text">🍽️ Type: <strong>{food.foodType}</strong></p>
                  <p className="card-text">💰 Price: <strong>₹{food.price}</strong></p>
                  <p className="card-text">📋 Status: <strong>{food.available ? 'Available' : 'Not Available'}</strong></p>
                  {food.available && (
                    <div className="d-flex justify-content-center">
                      <button className="btn btn-success btn-lg order-btn" onClick={() => handleOrder(food.id)}>
                        🛒 Order Food
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
