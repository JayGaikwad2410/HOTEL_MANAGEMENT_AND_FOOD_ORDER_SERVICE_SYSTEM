// src/AddCart.jsx
import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import UserNavabar from './UserNavabar';

export default function AddCart() {
  const { cartItems } = useContext(CartContext);

  return (
    <div>
      <UserNavabar />
      <div className="container mt-4">
        <h2 className="text-center">Your Cart</h2>
        <div className="row">
          {cartItems.length === 0 ? (
            <p className="text-center">Your cart is currently empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card h-100">
                  <img
                    src={item.img || 'https://via.placeholder.com/150'}
                    className="card-img-top"
                    alt={item.name}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    {item.description && <p className="card-text">Description: {item.description}</p>}
                    <p className="card-text">Price: ₹{item.price}</p>
                    {item.size && <p className="card-text">Size: {item.size}</p>}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
