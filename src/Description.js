import React from "react";
import product from "./product";


const Description = () => {
  return (
    <p style={{ fontStyle: "italic" }}>
      {product.description}
    </p>
  );
};

export default Description;