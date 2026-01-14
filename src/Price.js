import React from "react";
import product from "./product";


const Price = () => {
  return (
    <p style={{ fontWeight: "bold", color: "green" }}>
      Price: {product.price}
    </p>
  );
};

export default Price;
