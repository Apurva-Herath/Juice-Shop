import React, { useEffect, useRef } from 'react';
import MocktailsMenu from '../components/MocktailsMenu';

const MocktailsPage = () => {
  const videoRef = useRef(null);
  const videoPath = process.env.PUBLIC_URL + '/videos/mocktailbg.mp4';

  useEffect(() => {
    console.log('Video element:', videoRef.current);
    console.log('Full video URL:', window.location.origin + videoPath);
    
    if (videoRef.current) {
      videoRef.current.load();
      
      const playPromise = videoRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error('Error playing video:', error);
        });
      }
    }
  }, [videoPath]);

  return (
    <div className="w-full bg-orange-600">
      {/* Hero Section with Video */}
      <div className="w-full bg-orange-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-black mb-6">
            Refreshing Mocktails
          </h1>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
            Discover our handcrafted, alcohol-free mocktails made with fresh fruits and premium ingredients. Perfect for any occasion!
          </p>
          <div className="w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-xl">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto"
              onError={(e) => {
                console.error('Video error:', e);
                console.error('Video error details:', e.target.error);
              }}
            >
              <source src={videoPath} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
      
      {/* Mocktails Menu */}
      <MocktailsMenu />
    </div>
  );
};

export default MocktailsPage;
