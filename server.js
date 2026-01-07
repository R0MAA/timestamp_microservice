"use strict";

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.static("public"));

// Routes
require("./routes/api")(app);

// Root
app.get("/", (req, res) => {
  res.send("Timestamp Microservice");
});

// Listen
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app; // required for FCC testing
