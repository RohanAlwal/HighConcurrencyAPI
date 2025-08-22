const app = require('./app');
require('dotenv').config();
const connectDB = require('./config/db');

const port = process.env.PORT || 5000;

connectDB();

app.get('/', (req, res) => {
    res.send("Hey There!!"); 
})

app.listen(port, () => {
    console.log(`Server is Running on Port ${port}`);
});