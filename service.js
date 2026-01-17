require("express-async-errors");

const express = require("express");

require("dotenv").config(); // <-- load .env

const ConnectDB = require("./config/db");

const app = express();

app.use(express.json());

ConnectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`server is runing at localhost:${PORT}`);
});
