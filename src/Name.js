import React from "react";
import product from "./product";


const Name = () => {
  return (
    <h2 style={{ color: "#333" }}>
      {product.name}
    </h2>
  );
};

export default Name;