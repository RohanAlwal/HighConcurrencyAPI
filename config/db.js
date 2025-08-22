const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB!!");
    }
    catch(e){
        console.error("Got an Error Connecting DB: ", e);
    }
}

module.exports = connectDB;