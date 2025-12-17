import React from 'react';

const OurStory = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold text-center text-orange-700 mb-12">Our Story</h1>
      
      <div className="mb-8 flex justify-center">
        <img 
          src="/photos/group.jpeg" 
          alt="Aura Juice Shop Team"
          className="w-1/2 max-w-md rounded-lg shadow-md"
        />
      </div>
      
      <div className="prose prose-lg mx-auto text-gray-800">
        <p className="text-xl font-medium text-gray-900 mb-6 leading-relaxed">
          At Aura, we believe that a drink is more than just a drink — it's an experience, a feeling, and a moment of pure freshness.
        </p>
        
        <p className="mb-5 leading-relaxed font-medium">
          Our journey began with a simple idea: to create a place where everyone can enjoy healthy, vibrant, and naturally delicious beverages made with real fruits and honest ingredients.
        </p>
        
        <p className="mb-5 leading-relaxed font-medium">
          What started as a small passion for fresh juices soon transformed into a mission. We wanted to bring back the taste of real fruit, the kind you remember from childhood — sweet, juicy, refreshing, and made with love. Every bottle we blend today still carries that same intention.
        </p>
        
        <p className="mb-5 leading-relaxed font-medium">
          From early mornings at the fruit market to the final pour into your cup, we choose only the freshest, handpicked ingredients. No artificial colors. No preservatives. No shortcuts.
        </p>
        
        <p className="mb-5 leading-relaxed font-semibold italic">
          Just nature, crafted into the perfect drink.
        </p>
        
        <p className="mb-5 leading-relaxed font-medium">
          Whether you're here for an energizing smoothie, a refreshing fresh juice, or a powerful booster shot, we pour our heart into every sip. Aura is more than a juice shop — it's a place to recharge, feel good, and celebrate the flavors of life.
        </p>
        
        <p className="text-xl font-semibold text-gray-900 mt-10 mb-4">
          Welcome to our story.
        </p>
        
        <p className="text-2xl font-bold text-orange-600">
          Welcome to Aura — where freshness lives.
        </p>
      </div>
    </div>
  );
};

export default OurStory;
