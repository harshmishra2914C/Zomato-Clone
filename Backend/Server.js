const express = require('express');
const path = require('path');
const cors = require('cors');
const db = require('./Confiq/db');

const userRoutes = require('./Routes/userRoutes');
const productRoutes = require('./Routes/productRoutes');
const categoryRoutes = require('./Routes/categoryRoutes');
const vendorRoutes = require('./Routes/vendorRoutes');
const orderRoutes = require('./Routes/orderRoutes');

const app = express();

// Render provides the PORT through environment variables
const PORT = process.env.PORT || 8001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/orders', orderRoutes);

// Test database connection
app.get('/', async (req, res) => {
  try {
    await db.authenticate();
    res.status(200).json({
      message: 'Database connected successfully'
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

// Start server
async function startServer() {
  try {
    await db.authenticate();
    console.log('Database connected successfully');

    await db.sync({ alter: true });
    console.log('Database synchronized');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
}

startServer();