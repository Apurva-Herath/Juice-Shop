import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'credit',
    // Credit card fields
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    // PayPal field
    paypalEmail: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [receiptUrl, setReceiptUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    console.log('Form data updated:', { ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Generate order number (in a real app, this would come from the backend)
      const orderNum = 'AURA-' + Math.floor(100000 + Math.random() * 900000);
      
      // In a real app, you would send this data to your backend
      const orderData = {
        orderNumber: orderNum,
        customer: formData,
        items,
        total: totalPrice,
        orderDate: new Date().toLocaleString(),
      };

      console.log('Order data:', orderData);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Set order number and mark as placed
      setOrderNumber(orderNum);
      setOrderPlaced(true);
      
      // Clear the cart after a short delay
      setTimeout(() => {
        clearCart();
      }, 1000);
      
    } catch (error) {
      console.error('Error placing order:', error);
      alert('There was an error placing your order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateReceipt = () => {
    const doc = new jsPDF();
    
    // Add logo and header
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text('Aura Juice Bar', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text('123 Juice Street, Beverage City', 105, 28, { align: 'center' });
    doc.text('Phone: (123) 456-7890 | Email: info@aurajuice.com', 105, 34, { align: 'center' });
    
    // Add order info
    doc.setFontSize(18);
    doc.setTextColor(40, 40, 40);
    doc.text('ORDER RECEIPT', 105, 50, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Order #: ${orderNumber}`, 14, 65);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 72);
    doc.text(`Customer: ${formData.firstName} ${formData.lastName}`, 14, 79);
    
    // Add items table
    const tableColumn = ["Item", "Qty", "Price", "Total"];
    const tableRows = items.map(item => [
      item.name,
      item.quantity,
      `$${item.price.toFixed(2)}`,
      `$${(item.price * item.quantity).toFixed(2)}`
    ]);
    
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 90,
      styles: { 
        fontSize: 10,
        cellPadding: 2,
        valign: 'middle'
      },
      headStyles: {
        fillColor: [249, 115, 22], // orange-500
        textColor: 255,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [255, 247, 237] // orange-50
      },
      margin: { left: 14, right: 14 }
    });
    
    // Add total
    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(12);
    doc.text('Subtotal:', 140, finalY);
    doc.text(`$${totalPrice.toFixed(2)}`, 180, finalY);
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Total:', 140, finalY + 10);
    doc.text(`$${totalPrice.toFixed(2)}`, 180, finalY + 10);
    
    // Add thank you message
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text('Thank you for your order!', 105, finalY + 30, { align: 'center' });
    
    // Save the PDF
    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    setReceiptUrl(pdfUrl);
    
    // Auto-download the PDF
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `Aura_Order_${orderNumber}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (orderPlaced) {
    // Generate receipt if not already generated
    if (!receiptUrl) {
      generateReceipt();
    }
    
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-900">Order Placed Successfully!</h2>
          <p className="mt-2 text-gray-600">
            Thank you for your order #{orderNumber}. A confirmation has been sent to {formData.email}.
          </p>
          <div className="mt-6 space-y-4">
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = receiptUrl;
                link.download = `Aura_Order_${orderNumber}.pdf`;
                link.click();
              }}
              className="w-full md:w-auto inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Download Receipt
            </button>
            <button
              onClick={() => navigate('/products')}
              className="w-full md:w-auto inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
        
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
              <div className="space-y-8 divide-y divide-gray-200">
                <div>
                  <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Contact Information</h3>
                    <p className="mt-1 text-sm text-gray-500">We'll use this information to send you order confirmation and updates.</p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                      <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                        First name
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="firstName"
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-3">
                      <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                        Last name
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="lastName"
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-4">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email address
                      </label>
                      <div className="mt-1">
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-6">
                      <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                        Address
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="address"
                          id="address"
                          required
                          value={formData.address}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                        City
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="city"
                          id="city"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700">
                        ZIP / Postal code
                      </label>
                      <div className="mt-1">
                        <input
                          type="text"
                          name="zipCode"
                          id="zipCode"
                          required
                          value={formData.zipCode}
                          onChange={handleChange}
                          className="shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border-gray-300 rounded-md p-2 text-gray-900 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Payment Method</h3>
                    <p className="mt-1 text-sm text-gray-500">How would you like to pay?</p>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-y-6">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="credit"
                          name="paymentMethod"
                          type="radio"
                          value="credit"
                          checked={formData.paymentMethod === 'credit'}
                          onChange={handleChange}
                          className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="credit" className="font-medium text-gray-700">
                          Credit Card
                        </label>
                        {formData.paymentMethod === 'credit' && (
                          <div className="mt-4 space-y-4 pl-4 border-l-2 border-orange-200">
                            <div>
                              <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">
                                Card number
                              </label>
                              <input
                                type="text"
                                name="cardNumber"
                                id="cardNumber"
                                placeholder="1234 5678 9012 3456"
                                value={formData.cardNumber}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                required
                              />
                            </div>
                            <div>
                              <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">
                                Name on card
                              </label>
                              <input
                                type="text"
                                name="cardName"
                                id="cardName"
                                placeholder="John Smith"
                                value={formData.cardName}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                required
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label htmlFor="cardExpiry" className="block text-sm font-medium text-gray-700">
                                  Expiry date
                                </label>
                                <input
                                  type="text"
                                  name="cardExpiry"
                                  id="cardExpiry"
                                  placeholder="MM/YY"
                                  value={formData.cardExpiry}
                                  onChange={handleChange}
                                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                  required
                                />
                              </div>
                              <div>
                                <label htmlFor="cardCvv" className="block text-sm font-medium text-gray-700">
                                  CVV
                                </label>
                                <input
                                  type="text"
                                  name="cardCvv"
                                  id="cardCvv"
                                  placeholder="123"
                                  value={formData.cardCvv}
                                  onChange={handleChange}
                                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                  required
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="paypal"
                          name="paymentMethod"
                          type="radio"
                          value="paypal"
                          checked={formData.paymentMethod === 'paypal'}
                          onChange={handleChange}
                          className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="paypal" className="font-medium text-gray-700">
                          PayPal
                        </label>
                        {formData.paymentMethod === 'paypal' && (
                          <div className="mt-4 pl-4 border-l-2 border-orange-200">
                            <p className="text-sm text-gray-500 mb-4">You will be redirected to PayPal to complete your purchase securely.</p>
                            <div>
                              <label htmlFor="paypalEmail" className="block text-sm font-medium text-gray-700">
                                PayPal Email
                              </label>
                              <input
                                type="email"
                                name="paypalEmail"
                                id="paypalEmail"
                                placeholder="your@email.com"
                                value={formData.paypalEmail}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm p-2 border"
                                required
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="cash"
                          name="paymentMethod"
                          type="radio"
                          value="cash"
                          checked={formData.paymentMethod === 'cash'}
                          onChange={handleChange}
                          className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="cash" className="font-medium text-gray-700">
                          Cash on Delivery
                        </label>
                        {formData.paymentMethod === 'cash' && (
                          <p className="mt-2 text-sm text-gray-500">
                            Pay with cash when your order is delivered. An additional $2.00 cash handling fee will be added to your total.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <p>Subtotal</p>
                    <p>${totalPrice.toFixed(2)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                  <div className="mt-6">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Placing Order...' : 'Place Order'}
                    </button>
                  </div>
                  <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                    <p>
                      or{' '}
                      <button
                        type="button"
                        onClick={() => navigate('/cart')}
                        className="text-orange-600 font-medium hover:text-orange-500"
                      >
                        Return to Cart<span aria-hidden="true"> &rarr;</span>
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
