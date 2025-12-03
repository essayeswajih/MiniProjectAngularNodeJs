const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());   // ✅ allow all origins
app.use(express.json());

// Routes
const productRoutes = require("./productRoutes");
app.use("/products", productRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
