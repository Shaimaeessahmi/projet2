import React, { useState } from 'react';
import "./I.css";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

function Inscription({ setUser }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleSignUpClick = () => {
    setIsSignUp(true);
  };

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Submitting form with values:", values);
    axios
      .post("http://localhost:8080/form2", {
        username: values.username,
        email: values.email,
        password: values.password
      })
      .then((res) => {
        console.log("Registered Successfully!!", res);
        setUser(res.data.user);  // Mettre à jour l'utilisateur connecté
        navigate("/");  // Rediriger vers la page d'accueil
      })
      .catch((err) => {
        console.error("There was an error during registration:", err);
      });
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    axios
      .post("http://localhost:8080/login", {
        username: values.username,
        password: values.password
      })
      .then((res) => {
        console.log("Login Successful!!", res);
        setUser(res.data.user);  // Mettre à jour l'utilisateur connecté
        navigate("/");  // Rediriger vers la page d'accueil
      })
      .catch((err) => {
        console.error("There was an error during login:", err);
      });
  };

  return (
    <div className='nn'>
      <div className="login-container">
        {isSignUp ? (
          <form className="login-form" onSubmit={handleSubmit}>
            <p className="heading">Sign Up</p>
            <p className="paragraph">Create your account</p>
            <div className="input-group">
              <input
                required=""
                placeholder="Username"
                name="username"
                type="text"
                value={values.username}
                onChange={handleChange}
              />
            </div>
            <div className="input-group">
              <input
                required=""
                placeholder="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
              />
            </div>
            <div className="input-group">
              <input
                required=""
                placeholder="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
              />
            </div>
            <button type="submit">Sign Up</button>
            <div className="bottom-text">
              <p>Already have an account? <a href="#" onClick={() => setIsSignUp(false)}>Login</a></p>
            </div>
          </form>
        ) : (
          <form className="login-form" onSubmit={handleLoginSubmit}>
            <p className="heading">Login</p>
            <p className="paragraph">Login to your account</p>
            <div className="input-group">
              <input
                required=""
                placeholder="Username"
                name="username"
                type="text"
                value={values.username}
                onChange={handleChange}
              />
            </div>
            <div className="input-group">
              <input
                required=""
                placeholder="Password"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
              />
            </div>
            <button type="submit">Login</button>
            <div className="bottom-text">
              <p>Don't have an account? <a href="#" onClick={handleSignUpClick}>Sign Up</a></p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Inscription;
