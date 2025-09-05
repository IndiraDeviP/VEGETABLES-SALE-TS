import React from 'react';

type CartItemsProps = {
  listofItems: Map<string, number>;
};

const CartItems: React.FC<CartItemsProps> = ({ listofItems }) => {
  const itemsArray = Array.from(listofItems.entries()); // Convert Map to array

  return (
    <div className="cart-items">
      <h3>🛒 Your Cart</h3>
      {itemsArray.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {itemsArray.map(([name, quantity]) => (
            <li key={name}>
              <strong>{name}</strong>: {quantity}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartItems;