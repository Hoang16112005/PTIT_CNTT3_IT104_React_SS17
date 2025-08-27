import React, { useState } from 'react';

export default function Ex2() {
  const [product, setProduct] = useState({
    id: 1,
    name: "Coca cola",
    price: 1000,
    quantity: 10
  });

  return (
   
    <div>
         <h1>Exercise 2</h1>
      <p>ID: {product.id}</p>
      <p>Name: {product.name}</p>
      <p>Price: {product.price} $</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}