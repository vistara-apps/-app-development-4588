import React, { useState } from 'react'
import { Plus, Package, Users, DollarSign, TrendingUp, Eye, Edit, Trash2, BarChart3 } from 'lucide-react'

export default function ArtisanDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'analytics' | 'profile'>('overview')

  const stats = [
    { label: 'Total Products', value: '12', icon: Package, change: '+2 this month' },
    { label: 'Subscribers', value: '1,247', icon: Users, change: '+15% this month' },
    { label: 'Monthly Revenue', value: '$3,420', icon: DollarSign, change: '+22% this month' },
    { label: 'Profile Views', value: '2,156', icon: Eye, change: '+8% this month' }
  ]

  const products = [
    {
      id: 1,
      name: 'Handwoven Ceramic Bowl',
      status: 'active',
      price: 45,
      stock: 23,
      orders: 156,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Glazed Coffee Mug',
      status: 'active',
      price: 32,
      stock: 12,
      orders: 89,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Decorative Vase',
      status: 'draft',
      price: 78,
      stock: 0,
      orders: 0,
      rating: 0
    }
  ]

  const recentOrders = [
    { id: 1, customer: 'Emma K.', product: 'Ceramic Bowl', amount: '$45', status: 'shipped' },
    { id: 2, customer: 'Mike R.', product: 'Coffee Mug', amount: '$32', status: 'processing' },
    { id: 3, customer: 'Sarah L.', product: 'Ceramic Bowl', amount: '$45', status: 'delivered' }
  ]

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-4">
                <Icon className="h-8 w-8 text-primary" />
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <p className="text-text-secondary">{stat.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-xl font-bold text-text-primary mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-bg rounded-md">
                <div>
                  <p className="font-medium text-text-primary">{order.customer}</p>
                  <p className="text-sm text-text-secondary">{order.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text-primary">{order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold text-text-primary mb-6">Performance Chart</h3>
          <div className="h-48 bg-bg rounded-md flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-text-secondary">Revenue trends over time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-text-primary">My Products</h3>
        <button className="btn-primary inline-flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg">
              <tr>
                <th className="text-left p-4 font-medium text-text-primary">Product</th>
                <th className="text-left p-4 font-medium text-text-primary">Status</th>
                <th className="text-left p-4 font-medium text-text-primary">Price</th>
                <th className="text-left p-4 font-medium text-text-primary">Stock</th>
                <th className="text-left p-4 font-medium text-text-primary">Orders</th>
                <th className="text-left p-4 font-medium text-text-primary">Rating</th>
                <th className="text-left p-4 font-medium text-text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-gray-200">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                        <Package className="h-6 w-6 text-gray-400" />
                      </div>
                      <span className="font-medium text-text-primary">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="p-4 text-text-primary">${product.price}</td>
                  <td className="p-4 text-text-primary">{product.stock}</td>
                  <td className="p-4 text-text-primary">{product.orders}</td>
                  <td className="p-4 text-text-primary">{product.rating > 0 ? product.rating : '-'}</td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-text-secondary hover:text-accent">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-text-secondary hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-8">
      <h3 className="text-xl font-bold text-text-primary">Analytics & Insights</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h4 className="font-semibold text-text-primary mb-4">Revenue Trends</h4>
          <div className="h-64 bg-bg rounded-md flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-text-secondary">Monthly revenue chart</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h4 className="font-semibold text-text-primary mb-4">Customer Demographics</h4>
          <div className="h-64 bg-bg rounded-md flex items-center justify-center">
            <div className="text-center">
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <p className="text-text-secondary">Customer breakdown</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h4 className="font-semibold text-text-primary mb-4">Product Performance</h4>
        <div className="h-48 bg-bg rounded-md flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
            <p className="text-text-secondary">Product sales comparison</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderProfile = () => (
    <div className="space-y-8">
      <h3 className="text-xl font-bold text-text-primary">Artisan Profile</h3>
      
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Artisan Name
            </label>
            <input
              type="text"
              defaultValue="Sarah Chen"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Craft Type
            </label>
            <input
              type="text"
              defaultValue="Ceramic Artist"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Bio & Story
            </label>
            <textarea
              rows={6}
              defaultValue="Sarah discovered pottery during a difficult time in her life. What started as therapy became her passion and livelihood. She draws inspiration from Japanese minimalism and creates pieces that bring tranquility to everyday moments."
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Location
            </label>
            <input
              type="text"
              defaultValue="Portland, OR"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Years of Experience
            </label>
            <input
              type="number"
              defaultValue="8"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="mt-8">
          <button className="btn-primary">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">Artisan Dashboard</h1>
          <p className="text-text-secondary">Manage your products and track your success</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8 border-b border-gray-200">
            {[
              { key: 'overview', label: 'Overview', icon: BarChart3 },
              { key: 'products', label: 'Products', icon: Package },
              { key: 'analytics', label: 'Analytics', icon: TrendingUp },
              { key: 'profile', label: 'Profile', icon: Users }
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.key
                      ? 'border-primary text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'products' && renderProducts()}
          {activeTab === 'analytics' && renderAnalytics()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>
    </div>
  )
}