import React from 'react'
import { Package, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Package className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">
                LocalBox<span className="text-accent">+</span>
              </span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Connecting communities through curated local artisan products. 
              Supporting local businesses one box at a time.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </button>
              <button className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">How It Works</a></li>
              <li><a href="#subscriptions" className="text-gray-300 hover:text-white transition-colors duration-200">Subscription Plans</a></li>
              <li><a href="#artisans" className="text-gray-300 hover:text-white transition-colors duration-200">Meet Artisans</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Gift Subscriptions</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Corporate Partnerships</a></li>
            </ul>
          </div>

          {/* For Artisans */}
          <div>
            <h3 className="text-lg font-semibold mb-6">For Artisans</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Apply to Sell</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Artisan Guidelines</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Success Stories</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Resources</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Dashboard</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-gray-300">support@localboxplus.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-gray-300">1-800-LOCAL-BOX</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-gray-300">Portland, OR</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="font-medium mb-3">Subscribe to Updates</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-md text-white placeholder-gray-400 focus:ring-2 focus:ring-accent focus:border-transparent"
                />
                <button className="px-4 py-2 bg-accent text-white rounded-r-md hover:opacity-90 transition-opacity duration-200">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 LocalBox+. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}