import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import productService from '../services/productService';

function ProductList(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() =>{
    fetchProducts();
  }, []);

  const fetchProducts = async () =>{
    try{
      setLoading(true);
      const data = await productService.getProducts();
      setProducts(data.products);
      setError(null);
    }catch(err){
      setError('Failed to load products. Please try again.');
    }finally{
      setLoading(false);
    }
  };

  const handleDelete = async (id) =>{
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if(!confirmDelete){
        return;
    }

    try{
      await productService.deleteProduct(id);
      setProducts((prev) => prev.filter((product) => product._id !== id));
      alert('Product deleted successfully');
    }catch(err){
      alert('Failed to delete product. Please try again.');
    }
  };

  if(loading){
    return <p className="loading-text">Loading products...</p>;
  }
  if(error){
    return <p className="error-text">{error}</p>;
  }

  return (
    <div>
      <div className="add-btn-wrapper">
        <Link to="/add">
            <button>Add New Product</button>
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="empty-state">No products found. Add one to get started.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: '20px', width: '100%' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) =>(
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.category}</td>
                <td>{product.description}</td>
                <td>
                    <div className="action-buttons">
                        <Link to={`/edit/${product._id}`}>
                        <button className="btn-edit">Edit</button>
                        </Link>
                        <button className="btn-delete" onClick={() => handleDelete(product._id)}>
                        Delete
                        </button>
                    </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductList;