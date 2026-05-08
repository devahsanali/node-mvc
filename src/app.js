const express = require('express');

const app = express();

const productRoutes = require('./routes/product.routes');

const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());

app.use('/products', productRoutes);

app.use(errorHandler);

module.exports = app;