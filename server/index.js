require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Middleware MUST be before routes
app.use(cors());
app.use(express.json()); // <-- MOVE THIS UP

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Juice Shop Backend is running');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB✅');
        app.listen(process.env.PORT, () => {
            console.log("Server is running on port", process.env.PORT);
        });
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB', err);
    });
