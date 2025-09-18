import React from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../context/CartContext';

const Cart = ({ setCurrentPage }) => {
  const { state, dispatch } = useCart();

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const removeItem = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
  };

  const totalPrice = state.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {state.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <ul className="cart-items">
            {state.items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="item-info">
                  <span>{item.name}</span>
                  <span>₹{item.price.toFixed(2)}</span>
                </div>
                <div className="item-controls">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.id, parseInt(e.target.value, 10))
                    }
                  />
                  <button onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total: ₹{totalPrice.toFixed(2)}</strong>
          </div>
          <button className="neon-button" onClick={() => setCurrentPage('order')}>Place Order</button>
          <button className="neon-button" onClick={() => setCurrentPage('products')}>Continue Shopping</button>
        </div>
      )}
    </div>
  );
};

Cart.propTypes = {
  setCurrentPage: PropTypes.func.isRequired,
};

export default Cart;
