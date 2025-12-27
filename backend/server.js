const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "form",
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Error connecting to the database:", err);
    return;
  }
  console.log("Connected to the database");
});

// Route for contact form
app.post("/form1", (req, res) => {
  const sql =
    "INSERT INTO login2 (`name`, `email`, `phone`, `message`) VALUES (?)";
  const values = [
    req.body.name,
    req.body.email,
    req.body.phone,
    req.body.message,
  ];

  db.query(sql, [values], (err, data) => {
    if (err) {
      console.error("Error during the query:", err);
      return res.status(500).json(err);
    }
    return res
      .status(201)
      .json({ message: "Contact form submitted successfully", data });
  });
});

// Route for sign-up form
app.post("/form2", (req, res) => {
  const sql =
    "INSERT INTO login (`username`, `email`, `password`) VALUES (?, ?, ?)";
  const values = [req.body.username, req.body.email, req.body.password];

  db.query(sql, values, (err, data) => {
    if (err) {
      console.error("Error during the query:", err);
      return res.status(500).json(err);
    }
    return res
      .status(201)
      .json({ message: "User registered successfully", data });
  });
});
// Route for login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const sql = "SELECT * FROM login WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.error("Error during the query:", err);
      return res.status(500).json(err);
    }
    if (results.length > 0) {
      // User found
      return res
        .status(200)
        .json({ message: "Login successful", user: results[0] });
    } else {
      // User not found
      return res.status(401).json({ message: "Invalid username or password" });
    }
  });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080...");
});
