import { Routes, Route } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Product Management</h1>
      <p className="app-subtitle">Manage your product catalog</p>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add" element={<ProductForm mode="add" />} />
        <Route path="/edit/:id" element={<ProductForm mode="edit" />} />
      </Routes>
    </div>
  );
}

export default App;