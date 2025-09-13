import React from 'react'
import { ArrowRight, Package, Heart, Users } from 'lucide-react'

interface HeroProps {
  onSubscribe: () => void
}

export default function Hero({ onSubscribe }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-bg to-white">
      <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-primary leading-tight">
              Discover & Support
              <span className="block text-primary">Local Artisans</span>
            </h1>
            <p className="mt-6 text-xl text-text-secondary leading-relaxed">
              Curated monthly boxes featuring unique, handcrafted products from talented local makers. 
              Every purchase supports your community and preserves traditional craftsmanship.
            </p>
            
            {/* Features */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3">
                <Package className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm font-medium text-text-secondary">Curated Selection</span>
              </div>
              <div className="flex items-center space-x-3">
                <Heart className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm font-medium text-text-secondary">Artisan Stories</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm font-medium text-text-secondary">Community Impact</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="#subscriptions"
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-5 w-5" />
              </a>
              <a 
                href="#artisans"
                className="btn-secondary inline-flex items-center justify-center"
              >
                Meet Our Artisans
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative lg:pl-8">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg overflow-hidden shadow-card">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center p-8">
                  <Package className="h-24 w-24 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-text-primary mb-2">LocalBox+</h3>
                  <p className="text-text-secondary">Curating local products</p>
                </div>
              </div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 bg-surface rounded-lg shadow-card p-4 animate-slide-up">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">150+ Artisans</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-surface rounded-lg shadow-card p-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-sm font-medium">5000+ Products</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}