import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Femme from "./components/Femme";
import Homme from "./components/Homme";
import Navbar from "./components/Navbar";
import Accessoire from "./components/Accessoire";
import Cart from "./components/Cart";
import Inscription from "./components/Inscription";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: quantity } : item
      )
    );
  };

  return (
    <Router>
      <div>
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/femme" element={<Femme addToCart={addToCart} />} />
          <Route path="/homme" element={<Homme addToCart={addToCart} />} />
          <Route
            path="/accessoire"
            element={<Accessoire addToCart={addToCart} />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                updateQuantity={updateQuantity}
                removeFromCart={removeFromCart}
              />
            }
          />
          <Route
            path="/inscription"
            element={<Inscription setUser={setUser} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
