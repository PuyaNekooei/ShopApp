import React, { Children, createContext, useEffect, useState } from "react";

import api from "../services/config";

const ProductsContext = createContext();

function ProductsProvider() {
  // useState
  const [products, setProducts] = useState([]);

  // useEffect
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProducts(await api.get("./products"));
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      productsContext
      <ProductsContext.Provider value={products}>
        {Children}
      </ProductsContext.Provider>
    </div>
  );
}

export default ProductsProvider;
