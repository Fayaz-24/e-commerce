import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../context/CartContext';

const OrderPlacement = ({ setCurrentPage }) => {
  const { state, dispatch } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.address) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const order = {
        id: Date.now(),
        items: state.items,
        total: state.items.reduce((acc, item) => acc + item.price * item.quantity, 0),
        customer: formData,
      };
      dispatch({ type: 'SET_ORDER', payload: order });
      dispatch({ type: 'CLEAR_CART' });
      setCurrentPage('confirmation');
    }
  };

  return (
    <div className="order-placement">
      <h2>Place Your Order</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="address">Address:</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
          {errors.address && <span className="error">{errors.address}</span>}
        </div>
        <button type="submit">Submit Order</button>
      </form>
    </div>
  );
};

OrderPlacement.propTypes = {
  setCurrentPage: PropTypes.func.isRequired,
};

export default OrderPlacement;
