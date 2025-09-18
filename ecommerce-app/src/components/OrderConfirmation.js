import React from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../context/CartContext';

const OrderConfirmation = ({ setCurrentPage }) => {
  const { state } = useCart();

  if (!state.order) {
    return <div>No order found.</div>;
  }

  return (
    <div className="order-confirmation">
      <h2>Order Confirmation</h2>
      <p>Thank you for your order! Your order ID is {state.order.id}.</p>
      <div className="order-details">
        <h3>Order Summary</h3>
        <ul>
          {state.order.items.map((item) => (
            <li key={item.id}>
              {item.name} - Quantity: {item.quantity} - ₹{item.price.toFixed(2)}
            </li>
          ))}
        </ul>
        <p><strong>Total: ₹{state.order.total.toFixed(2)}</strong></p>
      </div>
      <div className="customer-info">
        <h3>Shipping Information</h3>
        <p>Name: {state.order.customer.name}</p>
        <p>Email: {state.order.customer.email}</p>
        <p>Address: {state.order.customer.address}</p>
      </div>
      <button className="neon-button" onClick={() => setCurrentPage('products')}>Continue Shopping</button>
    </div>
  );
};

OrderConfirmation.propTypes = {
  setCurrentPage: PropTypes.func.isRequired,
};

export default OrderConfirmation;
