import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const QuantityButton = ({ onClick, children, className = '' }) => (
  <motion.button
    whileTap={{ scale: 0.95 }}
    whileHover={{ scale: 1.05, backgroundColor: '#f5f5f5' }}
    onClick={onClick}
    className={`w-8 h-8 flex items-center justify-center border border-gray-300 text-gray-800 font-medium text-lg ${className}`}
    style={{ userSelect: 'none' }}
  >
    {children}
  </motion.button>
);

const QuantityInput = ({ value, onChange }) => {
  const [localValue, setLocalValue] = useState(value);
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    setLocalValue(value);
    setIsChanging(true);
    const timer = setTimeout(() => setIsChanging(false), 300);
    return () => clearTimeout(timer);
  }, [value]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    if (newValue === '') return;
    const numValue = parseInt(newValue, 10);
    if (!isNaN(numValue) && numValue > 0) {
      onChange(numValue);
    }
  };

  const handleBlur = () => {
    if (localValue === '' || parseInt(localValue, 10) < 1) {
      setLocalValue(1);
      onChange(1);
    }
  };

  return (
    <motion.div
      key={`quantity-${value}`}
      initial={{ scale: 1 }}
      animate={{
        scale: isChanging ? [1, 1.2, 1] : 1,
        color: isChanging ? '#ea580c' : 'inherit',
      }}
      className="relative"
    >
      <input
        type="number"
        min="1"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className="w-12 h-8 text-center border-t border-b border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-orange-600 font-semibold"
        aria-label="Quantity"
      />
    </motion.div>
  );
};

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [updatedItem, setUpdatedItem] = useState(null);

  const handleQuantityChange = (productId, newQuantity) => {
    const quantity = parseInt(newQuantity, 10);
    if (isNaN(quantity) || quantity < 1) return;
    
    setUpdatedItem({ id: productId, quantity });
    updateQuantity(productId, quantity);
    
    // Reset the updated item after animation
    setTimeout(() => setUpdatedItem(null), 1000);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products" 
          className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
      <AnimatePresence>
        {updatedItem && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg"
          >
            Updated quantity for {items.find(item => item.id === updatedItem.id)?.name}
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        {items.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="border-b border-gray-200 last:border-b-0 p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center">
              <motion.div 
                className="flex-shrink-0 mb-4 md:mb-0 md:mr-6"
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="h-32 w-32 object-cover rounded-lg shadow-md"
                />
              </motion.div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 hover:text-red-600"
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </div>
                <p className="text-gray-600 mb-2">{item.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-1">
                    <QuantityButton
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="rounded-l-md hover:bg-gray-100"
                      aria-label="Decrease quantity"
                    >
                      -
                    </QuantityButton>
                    <QuantityInput
                      value={item.quantity}
                      onChange={(newQuantity) => handleQuantityChange(item.id, newQuantity)}
                    />
                    <QuantityButton
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="rounded-r-md hover:bg-gray-100"
                      aria-label="Increase quantity"
                    >
                      +
                    </QuantityButton>
                  </div>
                  <span className="font-semibold text-lg text-orange-600">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <span className="text-lg font-bold">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="space-y-4">
          <Link
            to="/checkout"
            className="block w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-3 px-4 rounded-lg font-medium transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/products"
            className="block w-full bg-white border border-gray-300 text-gray-700 text-center py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
