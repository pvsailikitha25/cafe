import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Cart from './Cart';

const Header: React.FC = () => {
  const { state } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-amber-50 shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Coffee className="h-8 w-8 text-amber-700" />
              <h1 className="text-2xl font-bold text-amber-900">Brew & Bite</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 font-medium">Home</a>
              <a href="#menu" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 font-medium">Menu</a>
              <a href="#about" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 font-medium">About</a>
              <a href="#contact" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 font-medium">Contact</a>
            </nav>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-amber-800 hover:text-amber-600 transition-colors duration-200"
              >
                <ShoppingCart className="h-6 w-6" />
                {state.itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {state.itemCount}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-amber-800 hover:text-amber-600 transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-amber-200">
              <nav className="flex flex-col space-y-2">
                <a href="#home" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 py-2">Home</a>
                <a href="#menu" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 py-2">Menu</a>
                <a href="#about" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 py-2">About</a>
                <a href="#contact" className="text-amber-800 hover:text-amber-600 transition-colors duration-200 py-2">Contact</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Cart Sidebar */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;