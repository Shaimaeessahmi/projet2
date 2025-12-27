import React, { useState } from 'react';
import Image1 from '../images/tshirt.jpg';
import Image2 from '../images/h2.png';
import Image3 from '../images/h3.png';
import Image4 from '../images/h4.png';
import Image5 from '../images/jeans h2.jpg';
import Image6 from '../images/h6.png';
import Image7 from '../images/h7.png';
import Image8 from '../images/h8.jpg';
import Image9 from '../images/h9.jpg';
import Image10 from '../images/home44.jpg';
import Image11 from '../images/h11.jpg';
import Image12 from "../images/jeans h.jpg"

const products = [
  { id: 1, name: 'Tishert', price: 140, image: Image1,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 2, name: 'tjacket Verte', price: 159, image: Image2,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 3, name: 'tjacket cuir ', price: 189, image: Image3,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 4, name: 'Half Running Set', price: 199, image: Image4,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 5, name: 'Half Running Set', price: 199, image: Image5,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 6, name: 'Half Running Set', price: 199, image: Image6,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 7, name: 'tjacket Gris', price: 199, image: Image7, sizes: ['S', 'M', 'L', 'XL']},
  { id: 8, name: 'tjacket Noire', price: 199, image: Image8,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 9, name: 'tjacket Marron', price: 199, image: Image9,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 10, name: 'Ensemble Blue', price: 199, image: Image10,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 11, name: 'tjacket Blanche', price: 199, image: Image11,sizes: ['S', 'M', 'L', 'XL'] },
  { id: 12, name: 'Half Running Set', price: 199, image: Image12,sizes: ['S', 'M', 'L', 'XL'] },
];

const Homme = ({ addToCart }) => {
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
        <h2>Trending Homme</h2>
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

export default Homme;
