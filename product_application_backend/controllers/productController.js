import Product from "../models/Product.js";

const createProduct = async (req, res) =>{
    try{
        const {name, price, category, description} = req.body;
        const product = await Product.create({name, price, category, description});

        res.status(201).json({message: "Product created successfully", product});
    }catch(error){
        res.status(400).json({message: "Error creating product", error});
    }
};

const getProducts = async (req, res) =>{
    try{
        const products = await Product.find();
        res.status(200).json({message: "Products retrieved successfully", products});
    }catch(error){
        res.status(500).json({message: "Error retrieving products", error});
    }
};

const updateProduct = async (req, res) =>{
    try{
        const {id} = req.params;
        const {name, price, category, description} = req.body;
        const product = await Product.findById(id);
        if(!product){
            return res.status(404).json({message: "Product not found"});
        }
        const updatedProduct = await Product.findByIdAndUpdate(id,
            { name, price, category, description },
            { new: true, runValidators: true });
        res.status(200).json({message: "Product updated successfully", product: updatedProduct});
    }catch(error){
        res.status(400).json({message: "Error updating product", error});
    }
}

const deleteProduct = async (req, res) =>{
    try{
        const {id} = req.params;
        const product = await Product.findById(id);
        if(!product){
            return res.status(404).json({message: "Product not found"});
        }
        await Product.findByIdAndDelete(id);
        res.status(200).json({message: "Product deleted successfully"});
    }catch(error){
        res.status(500).json({message: "Error deleting product", error});
    }
};

const productController = {createProduct, getProducts, updateProduct, deleteProduct};
export default productController;