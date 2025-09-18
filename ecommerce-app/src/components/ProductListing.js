import React from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../context/CartContext';

const products = [
  { id: 1, name: 'Product A', price: 29.99, description: 'High quality product A' },
  { id: 2, name: 'Product B', price: 49.99, description: 'Premium product B' },
  { id: 3, name: 'Product C', price: 19.99, description: 'Affordable product C' },
];

const ProductListing = ({ setCurrentPage }) => {
  const { state, dispatch } = useCart();

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="product-listing">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="description">{product.description}</p>
            <p className="price">₹{product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <button className="view-cart-btn" onClick={() => setCurrentPage('cart')}>
        View Cart ({state.items.reduce((acc, item) => acc + item.quantity, 0)})
      </button>
    </div>
  );
};

ProductListing.propTypes = {
  setCurrentPage: PropTypes.func.isRequired,
};

export default ProductListing;
