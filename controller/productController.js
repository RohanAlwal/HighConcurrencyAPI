const ProductHC = require('../models/product');

const getProducts = async(req, res) => {
    try{
        const products = await ProductHC.find({});
        res.status(200).json(products);
    }
    catch(err){
        console.error("Error Fetching Products: ", err);
        res.status(500).json({message: "Server Error!!"});
    }
};

const addProduct = async(req, res) => {
    try{
        const {name, price} = req.body;
        const product = new ProductHC({name, price});
        await product.save();
        res.status(201).json(product);
    }
    catch(err){
        console.error("Error Adding Product: ", err);
        res.status(500).json({message: "Server Error!!"});
    }
};

module.exports = {getProducts, addProduct};