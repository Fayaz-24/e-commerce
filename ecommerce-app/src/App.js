import React from 'react';
import { CartProvider } from './context/CartContext';
import ProductListing from './components/ProductListing';
import Cart from './components/Cart';
import OrderPlacement from './components/OrderPlacement';
import OrderConfirmation from './components/OrderConfirmation';

function App() {
  const [currentPage, setCurrentPage] = React.useState('products');

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductListing setCurrentPage={setCurrentPage} />;
      case 'cart':
        return <Cart setCurrentPage={setCurrentPage} />;
      case 'order':
        return <OrderPlacement setCurrentPage={setCurrentPage} />;
      case 'confirmation':
        return <OrderConfirmation setCurrentPage={setCurrentPage} />;
      default:
        return <ProductListing setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <CartProvider>
      <div className="app">
        <header>
          <h1>E-commerce App</h1>
          <nav>
            <button onClick={() => setCurrentPage('products')}>Products</button>
            <button onClick={() => setCurrentPage('cart')}>Cart</button>
          </nav>
        </header>
        <main>{renderPage()}</main>
      </div>
    </CartProvider>
  );
}

export default App;
