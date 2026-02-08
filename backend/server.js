const express = require('express');
require('dotenv').config();

const app = express();

const cors = require('cors');
const connectDB = require('./dbConnection');
const Ticket = require('./schema');

app.use(cors());
app.use(express.json());
connectDB();

app.use("/api", require("./routes"));

app.listen(8080, () => {
    console.log("Server is running on port 8080");
});