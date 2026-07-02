import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, "Product name is required"]
    },
    price:{
        type: Number,
        required: [true, "Product price is required"]
    },
    category:{
        type: String,
        required:[true, "Please select a category for the product"],
        enum:{
            values: ["Others", "Electronics", "Clothing", "Books", "Home", "Beauty"],
            message: "{VALUE} is not a valid category"
        }
    },
    description:{
        type: String,
        required:[true, "Please provide a description about the product"]
    },
    createdAt:{
        type: Date,
        default: Date.now
    }
});

const Product = mongoose.model('Product', productSchema);
export default Product;