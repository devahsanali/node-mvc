const express = require('express');
const path = require('path');

const app = express();

const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');

const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use('/auth', userRoutes);

app.use('/products', productRoutes);

app.use(errorHandler);

module.exports = app;