require('dotenv').config();
const express = require('express');
const ConnectDB = require('./database/db');
const productRoutes = require('./routes/product-routes');
const app = express();

const PORT = process.env.PORT || 3000;


// Middleware to parse JSON requests
app.use(express.json());

// Connect to the database
ConnectDB();

// routes
app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});