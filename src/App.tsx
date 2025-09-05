import React from 'react';
import './App.css';
import { useState } from "react";
import VegetableBox from './components/vegetables';

const vegetables = [
  { name: 'Curry Leaves', image: '/Curry-Leaves.jpeg' },
  { name: 'Coriander Leaves', image: '/coriander-leaves.jpg' },
  { name: 'Drumstick Leaves', image: '/drumstick-leaves.jpg' },
  { name: 'Spinach', image: '/spinach.jpg' },
];

function App() {

  const [cartItems, setCartItems] = useState<Map<string, number>>(new Map());

  const handleAddToCart = (newItems: Map<string, number>) => {
    setCartItems(prevCart => {
      const updatedCart = new Map(prevCart);
      newItems.forEach((quantity, name) => {
        const existingQty = updatedCart.get(name) || 0;
        updatedCart.set(name, existingQty + quantity);
      });
      return updatedCart;
    });
  };

  const handleRemoveFromCart = (removedItem: string) => {
    setCartItems(() => {
    const updatedCart = new Map(cartItems);
    updatedCart.delete(removedItem);
    return updatedCart;
  });
  }


  return (
    <div className="App">
      <div className="cart-container">
          <button className='cart-button' id="cartBtn">Cart</button>
          <span className='notification' id="cartCount">{cartItems.size}</span>
        </div>
      <header className="App-header">
        <h2>Vegetables Sale !!!</h2>
        <div className="caption-wrapper">
          <p id="App-caption">Hurry Up!!! Discount !!! Discount !!! Discount !!! Sale Ends this week !!!!!</p>
        </div>
      </header>

      <div className="vegetable-container">
        {vegetables.map((veg, index) => (
          <VegetableBox key={index} name={veg.name} image={veg.image} onAddToCart={handleAddToCart} onRemovalFromCart={handleRemoveFromCart} />
        ))}
      </div>
    </div>
  );
}

export default App;
