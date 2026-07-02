import {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import productService from '../services/productService';

const CATEGORIES = ['Others', 'Electronics', 'Clothing', 'Books', 'Home', 'Beauty'];
const EMPTY_FORM = { name: '', price: '', category: '', description: '' };

function ProductForm({mode}){
  const isEdit = mode === 'edit';
  const {id} = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(isEdit);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() =>{
    if(!isEdit){
        return;
    }
    productService.getProducts()
      .then((data) =>{
        const product = data.products.find((p) => p._id === id);
        if(!product){
            return setError('Product not found');
        }
        const {name, price, category, description} = product;
        setFormData({ name, price, category, description });
      })
      .catch(() => setError('Failed to load product'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () =>{
    if(!formData.name.trim()){
        return 'Product name is required';
    }
    if(!formData.price || Number(formData.price) <= 0){
        return 'Valid price is required';
    }
    if(!formData.category){
        return 'Please select a category';
    }
    if(!formData.description.trim()){
        return 'Description is required';
    }
    return null;
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();
    const validationError = validate();
    if(validationError){
        return setError(validationError);
    }

    const payload = { ...formData, price: Number(formData.price) };

    try{
      setSubmitting(true);
      setError(null);
      isEdit ? await productService.updateProduct(id, payload) : await productService.createProduct(payload);
      alert(`Product ${isEdit ? 'updated' : 'added'} successfully`);
      navigate('/');
    }catch(err){
      setError(err.response?.data?.message || `Failed to ${isEdit ? 'update' : 'add'} product`);
    }finally{
      setSubmitting(false);
    }
  };

  if(loading){
    return <p className="loading-text">Loading...</p>;
  }
  if(error && isEdit && !formData.name){
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div className="form-page">
      <h2>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
      {error && <p className="error-text">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Product Name</label><br />
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div>
          <label>Price</label><br />
          <input type="number" name="price" value={formData.price} onChange={handleChange} />
        </div>
        <div>
          <label>Category</label><br />
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">-- Select Category --</option>
            {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label>Description</label><br />
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </div>
        <br />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;