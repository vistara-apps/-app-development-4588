import React from 'react'
import { Menu, X, Package, User } from 'lucide-react'

interface NavbarProps {
  currentView: 'home' | 'artisan-dashboard'
  onViewChange: (view: 'home' | 'artisan-dashboard') => void
}

export default function Navbar({ currentView, onViewChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <nav className="bg-surface shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => onViewChange('home')}
          >
            <Package className="h-8 w-8 text-accent" />
            <span className="text-xl font-bold text-text-primary">
              LocalBox<span className="text-accent">+</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onViewChange('home')}
              className={`font-medium transition-colors duration-200 ${
                currentView === 'home' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Home
            </button>
            <a href="#subscriptions" className="text-text-secondary hover:text-text-primary font-medium transition-colors duration-200">
              Subscriptions
            </a>
            <a href="#artisans" className="text-text-secondary hover:text-text-primary font-medium transition-colors duration-200">
              Artisans
            </a>
            <button 
              onClick={() => onViewChange('artisan-dashboard')}
              className={`font-medium transition-colors duration-200 ${
                currentView === 'artisan-dashboard' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              For Artisans
            </button>
            <button className="btn-primary">
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => {
                  onViewChange('home')
                  setIsMenuOpen(false)
                }}
                className="text-left font-medium text-text-secondary hover:text-text-primary"
              >
                Home
              </button>
              <a href="#subscriptions" className="font-medium text-text-secondary hover:text-text-primary">
                Subscriptions
              </a>
              <a href="#artisans" className="font-medium text-text-secondary hover:text-text-primary">
                Artisans
              </a>
              <button 
                onClick={() => {
                  onViewChange('artisan-dashboard')
                  setIsMenuOpen(false)
                }}
                className="text-left font-medium text-text-secondary hover:text-text-primary"
              >
                For Artisans
              </button>
              <button className="btn-primary w-full">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}