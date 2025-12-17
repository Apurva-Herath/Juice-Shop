import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Video Background with Overlay - Landscape */}
      <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 aspect ratio */}
        <div className="absolute top-0 left-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/videos/background-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center p-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white text-center">
              Welcome to <span className="text-white">Aura</span>
            </h1>
            <p className="text-white text-xl md:text-2xl mt-4 text-center max-w-2xl">
              Pure ingredients, handcrafted drinks, and a refreshing experience in every cup
            </p>
          </div>
        </div>
      </div>

      {/* Mocktails Section */}
      <div className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3 max-w-xs mx-auto">
                <img 
                  src="/photos/mocktails.jpeg" 
                  alt="Refreshing Mocktails"
                  className="rounded-lg shadow-lg w-full h-auto object-cover"
                />
              </div>
              <div className="md:w-1/2 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Signature Mocktails</h2>
                <p className="text-gray-600 mb-6">
                  Discover our exclusive range of handcrafted, alcohol-free mocktails made with fresh fruits and premium ingredients. Perfect for any occasion!
                </p>
                <Link 
                  to="/mocktails"
                  className="inline-flex items-center px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors"
                >
                  View Our Mocktails
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;