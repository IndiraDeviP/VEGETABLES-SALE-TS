import React, { useState } from 'react';

type VegetableBoxProps = {
  name: string;
  image: string;
  onAddToCart: (items: Map<string, number>) => void;
  onRemovalFromCart: (removedItem: string) => void;
};

function VegetableBox({ name, image, onAddToCart, onRemovalFromCart }: VegetableBoxProps) {
  const [quantity, setQuantity] = useState(0);
  const [items, setItems] = useState<Map<string, number>>(new Map());

  const AddButtonHandler = () => {
  const newQuantity = quantity + 1;
  setQuantity(newQuantity);

  setItems(prevItems => {
    const updatedItems = new Map(prevItems);
    updatedItems.set(name, newQuantity);
    return updatedItems;
  });
};

  const MinusButtonHandler = () => {
  setQuantity(prevQuantity => {
    const newQuantity = prevQuantity > 0 ? prevQuantity - 1 : 0;

    setItems(prevItems => {
      const updatedItems = new Map(prevItems);
      updatedItems.set(name, newQuantity);
      return updatedItems;
    });

    return newQuantity;
  });
};

  const ResetButtonHandler = () => {
    setQuantity(0);
    setItems(prevItems => {
      const updatedItems = new Map(prevItems);
      updatedItems.set(name, 0);
      return updatedItems;
    });
  };

 const RemoveButtonHandler = () => {
  setItems(prevItems => {
    const updatedItems = new Map(prevItems);
    updatedItems.delete(name); // Remove the item from the map
    return updatedItems;
  });

  setQuantity(0);

  if (typeof onRemovalFromCart === 'function') {
    onRemovalFromCart(name);
  }
};

  const AddToCartButtonHandler = () => {
    if (quantity >= 0) {
      onAddToCart(items);
    }
  };

  return (
    <div className="vegetable-box">
      <span className="vegetable-text">{name}</span>
      <img src={image} alt={name} className="vegetable-image" />
      <div className="vegetable-quantity">
        <button className="PlusQuantity" onClick={AddButtonHandler}>+</button>
        <button className="MinusQuantity" onClick={MinusButtonHandler}>-</button>
        <input type="text" value={quantity} readOnly />
      </div>
      <div className="mainButtons">
        <button onClick={AddToCartButtonHandler}>Add</button>
        <button onClick={RemoveButtonHandler}>Remove</button>
      </div>
    </div>
  );
}

export default VegetableBox;