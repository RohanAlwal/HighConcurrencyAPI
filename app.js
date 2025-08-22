const express = require('express');
const app = express();
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');

app.use(express.json());
app.use(cors());

app.use('/api/products', productRoutes);
app.use('/health', (req, res) => {
    res.send('API is Healthy!!');
})

module.exports = app;