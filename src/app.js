const express = require('express');

const app = express();

const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');

const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());

app.use('/auth', userRoutes);

app.use('/products', productRoutes);

app.use(errorHandler);

module.exports = app;