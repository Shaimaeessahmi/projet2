import React, { useState } from "react";
import axios from "axios";
import "./C.css";

function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Submitting form with values:", values);
    axios
      .post("http://localhost:8080/form1", values)
      .then((res) => {
        console.log("Registered Successfully!!", res);
      })
      .catch((err) => {
        console.error("There was an error during registration:", err);
        if (err.response) {
          console.error("Response data:", err.response.data);
          console.error("Response status:", err.response.status);
          console.error("Response headers:", err.response.headers);
        } else if (err.request) {
          console.error("Request data:", err.request);
        } else {
          console.error("Error message:", err.message);
        }
        console.error("Config:", err.config);
      });
  };

  return (
    <div className="container-f1">
      <form onSubmit={handleSubmit}>
        <div className="contact-box1">
          <div className="left-1"></div>
          <div className="right-1">
            <h2>Contact Us</h2>
            <input
              type="text"
              className="field-1"
              placeholder="Your Name"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              className="field-1"
              placeholder="Your Email"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              className="field-1"
              placeholder="Phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              required
            />
            <textarea
              placeholder="Message"
              className="field-1"
              name="message"
              value={values.message}
              onChange={handleChange}
              required
            ></textarea>
            <button className="btn">Send</button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Contact;
