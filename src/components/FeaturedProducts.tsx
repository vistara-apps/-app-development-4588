import React from 'react'
import { Star, Heart, ShoppingBag } from 'lucide-react'

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'Handwoven Ceramic Bowl',
      artisan: 'Sarah Chen',
      craftType: 'Pottery',
      price: 45,
      image: '/api/placeholder/300/300',
      rating: 4.9,
      story: 'Inspired by traditional Japanese techniques, each bowl is unique.',
      inStock: true
    },
    {
      id: 2,
      name: 'Artisan Coffee Blend',
      artisan: 'Mountain Roasters',
      craftType: 'Coffee Roasting',
      price: 24,
      image: '/api/placeholder/300/300',
      rating: 4.8,
      story: 'Small-batch roasted with beans from local sustainable farms.',
      inStock: true
    },
    {
      id: 3,
      name: 'Hand-forged Copper Mug',
      artisan: 'David Martinez',
      craftType: 'Metalwork',
      price: 38,
      image: '/api/placeholder/300/300',
      rating: 4.7,
      story: 'Traditional blacksmithing techniques meet modern design.',
      inStock: false
    },
    {
      id: 4,
      name: 'Organic Honey Set',
      artisan: 'Wildflower Apiaries',
      craftType: 'Beekeeping',
      price: 32,
      image: '/api/placeholder/300/300',
      rating: 5.0,
      story: 'Raw honey harvested from pesticide-free wildflower meadows.',
      inStock: true
    }
  ]

  return (
    <section className="py-16 sm:py-24 bg-bg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Discover unique, handcrafted items from our community of talented local artisans.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group cursor-pointer hover:shadow-xl transition-all duration-200">
              {/* Product Image */}
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-md mb-4 overflow-hidden relative">
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="h-16 w-16 text-gray-400" />
                </div>
                
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-medium bg-red-500 px-3 py-1 rounded-full text-sm">
                      Sold Out
                    </span>
                  </div>
                )}

                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
                </button>
              </div>

              {/* Product Info */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-primary">{product.craftType}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-text-secondary">{product.rating}</span>
                  </div>
                </div>

                <h3 className="font-bold text-text-primary mb-1 group-hover:text-primary transition-colors duration-200">
                  {product.name}
                </h3>

                <p className="text-sm text-text-secondary mb-2">by {product.artisan}</p>

                <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                  {product.story}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-text-primary">${product.price}</span>
                  <button 
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      product.inStock
                        ? 'bg-primary text-white hover:opacity-90'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add to Box' : 'Sold Out'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            View All Products
          </button>
        </div>
      </div>
    </section>
  )
}