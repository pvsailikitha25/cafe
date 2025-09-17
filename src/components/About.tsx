import React from 'react';
import { Coffee, Heart, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Brew & Bite
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our story began with a simple passion: bringing people together over exceptional coffee 
            and delicious food in a warm, welcoming atmosphere.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Coffee shop interior"
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2015, Brew & Bite started as a small neighborhood coffee shop with big dreams. 
              We believed that great coffee should be accessible to everyone, and that food should be 
              made with love and the finest ingredients.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Today, we're proud to serve our community with artisan-roasted coffee, freshly baked pastries, 
              and gourmet meals that bring people together. Every cup we serve and every dish we prepare 
              is a testament to our commitment to quality and hospitality.
            </p>
            <div className="flex items-center gap-4">
              <Award className="h-8 w-8 text-amber-600" />
              <span className="text-lg font-semibold text-gray-800">Award-winning coffee since 2018</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-8">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Coffee className="h-8 w-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Premium Quality</h4>
            <p className="text-gray-600">
              We source our beans directly from sustainable farms and roast them to perfection in small batches.
            </p>
          </div>
          
          <div className="p-8">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Made with Love</h4>
            <p className="text-gray-600">
              Every item on our menu is crafted with care, using fresh, locally-sourced ingredients whenever possible.
            </p>
          </div>
          
          <div className="p-8">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Community Focus</h4>
            <p className="text-gray-600">
              We're more than a cafe - we're a gathering place where friends meet, ideas are born, and memories are made.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;