import { useState } from 'react';
import { useCart } from '../context/CartContext';

const categories = {
  smoothies: [
    {
      id: 1,
      name: 'Aura Sunrise Smoothie',
      description: 'A rich blend of mango, banana, and fresh orange, giving a golden, energizing start to your day.',
      price: 6.99,
      image: '/photos/aura.jpeg',
      category: 'smoothies'
    },
    {
      id: 2,
      name: 'Berry Bliss Smoothie',
      description: 'Strawberry, blueberry, and creamy yogurt blended to perfection for a sweet antioxidant boost.',
      price: 7.49,
      image: '/photos/berry.jpeg',
      category: 'smoothies'
    },
    {
      id: 3,
      name: 'Tropical Dream Smoothie',
      description: 'Mango, pineapple, and coconut milk create a smooth, island-style refreshing drink.',
      price: 7.99,
      image: '/photos/Tropical.jpeg',
      category: 'smoothies'
    },
    {
      id: 4,
      name: 'Green Power Smoothie',
      description: 'Spinach, apple, kiwi, and banana combined into a nutrient-packed, naturally sweet detox blend.',
      price: 6.99,
      image: '/photos/spinach.jpeg',
      category: 'smoothies'
    },
    {
      id: 5,
      name: 'Chocolate Banana Smoothie',
      description: 'Ripe banana, cocoa, and milk blended into a velvety, dessert-like smoothie you\'ll crave all day.',
      price: 6.49,
      image: '/photos/chocolate.jpeg',
      category: 'smoothies'
    }
  ],
  juices: [
    {
      id: 6,
      name: 'Classic Orange Fresh',
      description: 'Freshly squeezed oranges bursting with vitamin C and sweet citrus flavor.',
      price: 5.99,
      image: '/photos/orange.jpeg',
      category: 'juices'
    },
    {
      id: 7,
      name: 'Mixed Fruit Delight',
      description: 'A vibrant blend of apple, pineapple, orange, and watermelon—perfectly balanced and refreshing.',
      price: 6.49,
      image: '/photos/Mixed.jpeg',
      category: 'juices'
    },
    {
      id: 8,
      name: 'Watermelon Splash',
      description: 'Cold-pressed watermelon juice with a hint of lime for an extra refreshing twist.',
      price: 5.99,
      image: '/photos/watermelon.jpeg',
      category: 'juices'
    },
    {
      id: 9,
      name: 'Ginger Lime Refresher',
      description: 'A zesty fusion of lime and ginger, ideal for cleansing and cooling.',
      price: 6.29,
      image: '/photos/ginger.jpeg',
      category: 'juices'
    },
    {
      id: 10,
      name: 'Carrot Apple Boost',
      description: 'Crisp apples and sweet carrots blended to create a smooth, healthy immune booster.',
      price: 6.79,
      image: '/photos/carrot.jpeg',
      category: 'juices'
    }
  ],
  boosters: [
    {
      id: 11,
      name: 'Immunity Booster Mixer',
      description: 'Orange, ginger, turmeric, and honey come together to strengthen your immunity naturally.',
      price: 7.49,
      image: '/photos/immunity.jpeg',
      category: 'boosters'
    },
    {
      id: 12,
      name: 'Energy Green Fuel',
      description: 'Spinach, green apple, cucumber, and mint to hydrate and power up your day.',
      price: 7.99,
      image: '/photos/energy.jpeg',
      category: 'boosters'
    },
    {
      id: 13,
      name: 'Vitamin Shot Mixer',
      description: 'Carrot, beetroot, and orange blended for a strong vitamin-packed power drink.',
      price: 7.29,
      image: '/photos/vitamin.jpeg',
      category: 'boosters'
    },
    {
      id: 14,
      name: 'Detox Cleanser Mixer',
      description: 'Cucumber, lime, apple, and mint for a cooling, cleansing detox.',
      price: 7.59,
      image: '/photos/detox.jpeg',
      category: 'boosters'
    },
    {
      id: 15,
      name: 'Muscle Recovery Mixer',
      description: 'Banana, peanut butter, oats, and milk for a protein-rich post-workout drink.',
      price: 7.99,
      image: '/photos/muscle.jpeg',
      category: 'boosters'
    }
  ],
  shots: [
    {
      id: 16,
      name: 'Ginger Zing Shot',
      description: 'A bold mix of ginger, lemon, and honey—quick immunity kick in one sip.',
      price: 4.99,
      image: '/photos/gingerzing.jpeg',
      category: 'shots'
    },
    {
      id: 17,
      name: 'Turmeric Glow Shot',
      description: 'Turmeric, black pepper, and warm citrus blend to reduce inflammation and boost recovery.',
      price: 5.49,
      image: '/photos/turmeric.jpeg',
      category: 'shots'
    },
    {
      id: 18,
      name: 'Metabolism Fire Shot',
      description: 'Lemon, cinnamon, chili, and ginger for a spicy metabolism-boosting punch.',
      price: 4.99,
      image: '/photos/metabolism.jpeg',
      category: 'shots'
    },
    {
      id: 19,
      name: 'Aloe Detox Shot',
      description: 'Pure aloe vera with lime to cool, cleanse, and promote digestion.',
      price: 5.29,
      image: '/photos/Aloe.jpeg',
      category: 'shots'
    },
    {
      id: 20,
      name: 'Vitamin C Citrus Shot',
      description: 'Concentrated orange + lime shot for immediate freshness and immunity.',
      price: 4.79,
      image: '/photos/vitaminc.jpeg',
      category: 'shots'
    }
  ]
};

export default function ProductsPage() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('smoothies');
  const products = categories[activeCategory] || [];
  const juices = categories['juices'] || [];
  const boosters = categories['boosters'] || [];
  const shots = categories['shots'] || [];

  const handleAddToCart = (product) => {
    console.log('Adding to cart:', product);
    addToCart(product);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      {/* Category Section */}
      <div className="mb-16">
        <h1 className="text-3xl font-bold text-center text-orange-700 mb-2">OUR MENU</h1>
        <h2 className="text-2xl font-bold text-center text-black mb-8">Smoothies</h2>
        
        {products.length === 0 ? (
          <p className="text-gray-600 text-center">No products available in this category.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-orange-600">${product.price.toFixed(2)}</span>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Fresh Juices Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-black mb-8">Fresh Juices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {juices.map((juice) => (
            <div key={juice.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 overflow-hidden">
                <img 
                  src={juice.image} 
                  alt={juice.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{juice.name}</h3>
                <p className="text-gray-600 mb-4">{juice.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-orange-600">${juice.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddToCart(juice)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booster Mixers Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-black mb-8">Booster Mixers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {boosters.map((booster) => (
            <div key={booster.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 overflow-hidden">
                <img 
                  src={booster.image} 
                  alt={booster.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{booster.name}</h3>
                <p className="text-gray-600 mb-4">{booster.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-orange-600">${booster.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddToCart(booster)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Specialty Shots Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center text-black mb-8">Specialty Shots</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {shots.map((shot) => (
            <div key={shot.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-40 overflow-hidden">
                <img 
                  src={shot.image} 
                  alt={shot.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{shot.name}</h3>
                <p className="text-gray-600 mb-4">{shot.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-orange-600">${shot.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddToCart(shot)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Space for additional categories */}
      <div className="mt-16 pt-8 border-t border-gray-200">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">More Categories Coming Soon</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {['Seasonal Specials', 'Healthy Snacks'].map((item, index) => (
            <span key={index} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
