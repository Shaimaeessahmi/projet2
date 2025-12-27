import React from 'react';
import Image1 from '../images/Acc4.jpg';
import Image2 from '../images/A2.jpg';
import Image3 from '../images/Acc.jpg';
import Image4 from '../images/A4.jpg';
import Image5 from '../images/hom.jpg';
import Image6 from '../images/colier1.jpg';
import Image7 from '../images/A2.jpg';
import Image8 from '../images/A8.jpeg';
import Image9 from '../images/Acc2.jpg';
import Image10 from '../images/montre.jpg';
import Image11 from '../images/A5.jpg';
import Image12 from '../images/hom1.jpg';
import "./Femme.css"

const products = [
  { id: 1, name: 'Lunettes', price: 85, image: Image1 },
  { id: 2, name: 'montre pour Homme', price: 70, image: Image12 },
  { id: 3, name: ' Chouchos unicolors', price: 35, image: Image3 },
  { id: 4, name: 'Boucles doreilles', price: 39, image: Image4 },
  { id: 5, name: 'Bagues pour Homme', price: 60, image: Image5 },
  { id: 6, name: 'Collier pour Femme ', price: 100, image: Image6 },
  { id: 7, name: 'collier pour Femme', price: 110, image: Image7 },
  { id: 8, name: 'coliier pour homme ', price: 130, image: Image8 },
  { id: 9, name: 'Bandeaux', price: 45, image: Image9 },
   { id: 10, name: ' montre pour Homme', price: 99, image: Image10 },
    { id: 11, name: 'Boucles doreilles', price: 30, image: Image11 },
     { id: 12, name: 'Bagues pour Femme ', price: 90, image: Image2 },

];

const Accessoire = ({ addToCart }) => {
  return (
    <section className="trending-product" id="trending">
      <div className="center-text">
        <h2>Trending  Accessoire</h2>
      </div>
      <div className="products">
        {products.map((product) => (
          <div className="row" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="price">
              <h4>{product.name}</h4>
              <p>{product.price}dh</p>
  <button  className="button1" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Accessoire;
