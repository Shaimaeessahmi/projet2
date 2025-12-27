import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating'; // Importer le composant StarRating

import "../App.css";
import Footer from './Footer';

const products = [
  { id: 1, image: require("../images/manteau.jpg"), discount: '50%', price: 259, name: 'Trench Verte', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 2, image: require("../images/veste.jpg"), discount: '30%', price: 160, name: 'Veste Noir', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 3, image: require("../images/survetement2.jpg"), discount: '70%', price: 230, name: 'Ensemble Beige', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 4, image: require("../images/survetement3.jpg"), discount: '50%', price: 169, name: 'Ensemble Blue', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 5, image: require("../images/manteau4.jpg"), discount: 'Sale', price: 150, name: 'Manteau Beige', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 6, image: require("../images/survetement5.jpg"), discount: '70%', price: 199, name: 'Half Running Set', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 7, image: require("../images/arrivage1.jpg"), discount: 'Sale', price: 240, name: 'Veste Verte', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 8, image: require("../images/survetement8.jpg"), discount: '50%', price: 188, name: 'Ensemble Gris', sizes: ['S', 'M', 'L', 'XL'] },
  { id: 9, image: require("../images/survetement4.jpg"), discount: 'Sale', price: 139, name: 'Ensemble Noir', sizes: ['S', 'M', 'L', 'XL'] },
];

   const Home = ({ addToCart }) => {
  const [selectedSizes, setSelectedSizes] = useState({});
   const handleSizeChange = (productId, size) => {
    setSelectedSizes(prevState => ({
      ...prevState,
      [productId]: size,
    }));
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
    <div>
      <section className="main-home">
        <div className="main-text">
          <h1>New <br />Collection</h1>
          <p>There's Nothing like Trend</p>
          <Link to="/contact" className="main-btn">Contactez-nous<i className="bx bx-right-arrow-alt"></i></Link>
        </div>
        <div className="down-arrow">
          <a href="#trending" className="down"><i className="bx bx-down-arrow-alt"></i></a>
        </div>
      </section>

      <section className="trending-product" id="trending">
        <div className="center-text">
          <h2>Trending <span>Products</span></h2>
        </div>
        <div className="products">
          {products.map((product) => (
            <div className="row" key={product.id}>
              <div className='product-image'>
                <img src={product.image} alt="" />
              </div>
              <div className="product-text">
                <h5>{product.discount}</h5>
              </div>
              <div className="price">
                <h4>{product.name}</h4>
                <div className="size-buttons">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`size-button ${selectedSizes[product.id] === size ? 'selected' : ''}`}
                      onClick={() => handleSizeChange(product.id, size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p>{product.price} dh</p>
                <button className="button1" onClick={() => handleAddToCart(product)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </section>
<section className="client-reviews">
        <div className="testimonial mySwiper">
          <div className="testi-content swiper-wrapper">
            <div className="slide swiper-slideb"></div>
          </div>
          <h1>Client Reviews</h1>
          <br />
          <br />
          <div className="circle-image">
            <img src={require("../images/revi.jpeg")} alt="" />
          </div>
          <p>Je suis absolument ravi de cette application de shopping !<br />L'interface est très intuitive et facile à naviguer.<br />J'ai pu trouver rapidement les produits que je recherchais grâce à la barre de recherche efficace et aux filtres bien pensés.</p>
          <br />
          <StarRating />
          <h2>Leila EL Alami</h2>
        </div>
      </section>

      <section className="Update-news">
        <div className="up-center-text">
          <h2>New Arrival</h2>
        </div>
        <div className="update-cart">
          <div className="cart">
            <div className="cart-image">
              <img src={require("../images/arr.jpg")} alt="" />
            </div>
          </div>
          <div className="cart">
            <div className="cart-image">
              <img src={require("../images/arr1.jpg")} alt="" />
            </div>
          </div>
          <div className="cart">
            <div className="cart-image">
              <img src={require("../images/arr3.jpg")} alt="" />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Home;
