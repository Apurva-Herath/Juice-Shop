import React from 'react';
import { useCart } from '../context/CartContext';

const mocktails = [
  {
    id: 1,
    name: 'Citrus Sunset',
    image: '/photos/citrussunset.jpeg',
    description: 'A refreshing blend of orange, pineapple, and a splash of passion fruit, topped with soda. A bright, tropical drink that tastes like the perfect golden sunset.',
    price: 7.99
  },
  {
    id: 2,
    name: 'Strawberry Aura Fizz',
    image: '/photos/strawberryaura.jpeg',
    description: 'Fresh strawberry purée mixed with lime, mint, and sparkling soda. Light, bubbly, and full of flavor.',
    price: 7.99
  },
  {
    id: 3,
    name: 'Pineapple Ginger Spark',
    image: '/photos/pineappleginger.jpeg',
    description: 'Sweet pineapple juice shaken with zesty ginger syrup and lime. A sweet–spicy combo that wakes up your senses.',
    price: 7.99
  },
  {
    id: 4,
    name: 'Lemon Basil Cooler',
    image: '/photos/lemonbasil.jpeg',
    description: 'Fresh lemonade infused with fragrant basil leaves and a hint of honey. Smooth, calming, and perfectly refreshing.',
    price: 7.99
  },
  {
    id: 5,
    name: 'Watermelon Breeze',
    image: '/photos/watermelonbreeze.jpeg',
    description: 'Chilled watermelon juice blended with mint, lime, and a touch of rose water. A cool and hydrating classic.',
    price: 7.99
  },
  {
    id: 6,
    name: 'Mango Passion Twist',
    image: '/photos/mangopassion.jpeg',
    description: 'A creamy blend of mango and passion fruit with a splash of soda for a fun tropical sparkle.',
    price: 7.99
  },
  {
    id: 7,
    name: 'Green Apple Splash',
    image: '/photos/greenapple.jpeg',
    description: 'Crisp green apple juice with lemon, mint, and a slightly fizzy finish. Sweet, sour, and super refreshing.',
    price: 7.99
  },
  {
    id: 8,
    name: 'Peach Paradise Cooler',
    image: '/photos/peach.jpeg',
    description: 'Peach puree mixed with orange juice, lemon, and soda. Smooth, fruity, and perfect for summer days.',
    price: 7.99
  },
  {
    id: 9,
    name: 'Blue Lagoon Refresher',
    image: '/photos/bluelagoon.jpeg',
    description: 'Blue curacao syrup (non-alcoholic) blended with lemonade and crushed ice. A cool, ocean-blue classic.',
    price: 7.99
  },
  {
    id: 10,
    name: 'Coco Mint Chill',
    image: '/photos/coco.jpeg',
    description: 'Tender coconut water blended with lime and fresh mint. Light, soothing, and naturally hydrating.',
    price: 7.99
  }
];

const MocktailsMenu = () => {
  const { addToCart } = useCart();
  
  const handleAddToCart = (mocktail) => {
    addToCart({
      ...mocktail,
      quantity: 1,
      id: `mocktail-${mocktail.id}` // Add prefix to avoid ID conflicts
    });
  };
  return (
    <div className="py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-black mb-8 text-center">Our Signature Mocktails</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mocktails.map((mocktail) => (
            <div key={mocktail.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={mocktail.image} 
                  alt={mocktail.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{mocktail.name}</h3>
                <p className="text-gray-600 mb-4">{mocktail.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-orange-600">${mocktail.price.toFixed(2)}</span>
                  <button 
                    className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    onClick={() => handleAddToCart(mocktail)}
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MocktailsMenu;
