import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Visit Us Today
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Come experience our cozy atmosphere, exceptional service, and unforgettable flavors. 
            We can't wait to welcome you to the Brew & Bite family.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Location</h4>
                    <p className="text-gray-600">
                      Shop No. 15, Khan Market<br />
                      New Delhi, Delhi<br />
                      110003, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Phone</h4>
                    <p className="text-gray-600">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                    <p className="text-gray-600">hello@brewandbite.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Hours</h4>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 7:00 AM - 10:00 PM</p>
                      <p>Saturday: 8:00 AM - 11:00 PM</p>
                      <p>Sunday: 8:00 AM - 10:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  className="bg-amber-600 hover:bg-amber-700 text-white p-3 rounded-full transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
              <p className="text-gray-600 mt-4">
                Stay updated with our latest offerings, events, and coffee tips!
              </p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div 
              className="h-full min-h-[400px] bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=800)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="bg-white bg-opacity-90 p-8 rounded-lg text-center">
                <MapPin className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h4 className="text-xl font-bold text-gray-800 mb-2">Find Us Here</h4>
                <p className="text-gray-600">
                  Located in the heart of downtown, we're easy to find and even easier to love.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;