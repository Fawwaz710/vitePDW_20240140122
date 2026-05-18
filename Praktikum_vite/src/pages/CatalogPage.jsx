import { useState } from "react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

import "../styles/catalog.css";

function CatalogPage({

  currentUser,
  products,
  onLogout,

}) {

  const [selectedProduct,
  setSelectedProduct] =
    useState(null);

  return (

    <div className="catalog-page">

      <Navbar
        currentUser={currentUser}
        onLogout={onLogout}
      />

      <div className="product-grid">

        {products.map((item)=>(

          <ProductCard
            key={item.id}
            item={item}
            onClick={()=>
              setSelectedProduct(item)
            }
          />

        ))}

      </div>

      {selectedProduct && (

        <ProductModal
          product={selectedProduct}
          onClose={()=>
            setSelectedProduct(null)
          }
        />

      )}

    </div>

  );
}

export default CatalogPage;