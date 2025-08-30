'use client';

import { useState, useEffect } from 'react';

export default function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 left-6 bg-gray-800 hover:bg-gray-900 text-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-50 cursor-pointer"
      aria-label="Volver arriba"
    >
      <div className="w-6 h-6 flex items-center justify-center">
        <i className="ri-arrow-up-line text-xl"></i>
      </div>
    </button>
  );
}