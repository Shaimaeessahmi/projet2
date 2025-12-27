import React, { useState } from 'react';
import Image1 from '../images/blazer.jpg';
import Image2 from '../images/robe1.jpg';
import Image3 from '../images/che.jpg';
import Image4 from '../images/chemis1.jpg';
import Image5 from '../images/jeans.jpg';
import Image6 from '../images/chemi.jpg';
import Image7 from '../images/tjacket 1.jpg';
import Image8 from '../images/robe.jpg';
import Image9 from '../images/tjacket 2.jpg';
import Image10 from "../images/ensemble.jpg";
import Image11 from "../images/veste7.jpg";
import Image12 from "../images/jeans1.jpg";

const products = [
  { id: 1, name: 'Chemise blue', price: 140, image: Image1, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 2, name: 'Robe blanch', price: 199, image: Image2, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 3, name: 'Chemise', price: 199, image: Image3, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 4, name: 'chemise ', price: 199, image: Image4, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 5, name: 'jeans blue', price: 199, image: Image5, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 6, name: 'Chemise ', price: 199, image: Image6, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 7, name: 'Half Running Set', price: 199, image: Image7, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 8, name: 'Robe rose', price: 199, image: Image8, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 9, name: 'Half Running Set', price: 199, image: Image9, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 10, name: 'Ensemble', price: 199, image: Image10, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 11, name: 'Veste noir', price: 199, image: Image11, sizes: ['S', 'M', 'L', 'XL'] },
  { id: 12, name: 'Half Running Set', price: 199, image: Image12, sizes: ['S', 'M', 'L', 'XL'] },
];

const Femme = ({ addToCart }) => {
  const [selectedSizes, setSelectedSizes] = useState({});
 
  const handleSizeChange = (product, size) => {
    setSelectedSizes({ ...selectedSizes, [product.id]: size });
  };

  const handleAddToCart = (product) => {
    const selectedSize = selectedSizes[product.id];
    if (selectedSize) {
      addToCart({ ...product, taille: selectedSize });
    } else {
      alert("Please select a size before adding to cart.");
    }
  };

  return (
    <section className="trending-product" id="trending">
      <div className="center-text">
        <h2>Trending Femme </h2>
      </div>
      <div className="products">
        {products.map((product) => (
          <div className="row" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="price">
              <h4>{product.name}</h4>
              <div className="size-buttons">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`size-button ${selectedSizes[product.id] === size ? 'selected' : ''}`}
                    onClick={() => handleSizeChange(product, size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <p>{product.price}dh</p>
              <button className="button1" onClick={() => handleAddToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Femme;
