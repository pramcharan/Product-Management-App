import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const getProducts = async () =>{
    try{
        const response = await axios.get(`${API_URL}`);
        return response.data;
    }catch(error){
        console.error('Error fetching products:', error);
        throw error;
    }
};

const createProduct = async (productData) =>{
    try{
        const response = await axios.post(`${API_URL}`, productData);
        return response.data;
    }catch(error){
        console.error('Error creating product:', error);
        throw error;
    }
};

const updateProduct = async (productId, productData) =>{
    try{
        const response = await axios.put(`${API_URL}/${productId}`, productData);
        return response.data;
    }catch(error){
        console.error(`Error updating product with id ${productId}:`, error);
        throw error;
    }
};

const deleteProduct = async (productId) =>{
    try{
        const response = await axios.delete(`${API_URL}/${productId}`);
        return response.data;
    }catch(error){
        console.error(`Error deleting product with id ${productId}:`, error);
        throw error;
    }
};

const productService = {getProducts, createProduct, updateProduct, deleteProduct};

export default productService;