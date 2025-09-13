import React, { useState } from 'react'
import { Heart, MessageCircle, Share, Camera, TrendingUp, Users } from 'lucide-react'

export default function CommunityFeed() {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())

  const posts = [
    {
      id: 1,
      type: 'unboxing',
      author: 'Emma K.',
      timestamp: '2 hours ago',
      content: 'Just unboxed my October Artisan box! The ceramic mug by Sarah Chen is absolutely gorgeous. The craftsmanship is incredible! 🏺✨',
      image: '/api/placeholder/400/300',
      likes: 24,
      comments: 8,
      tags: ['#unboxing', '#ceramics', '#SarahChen']
    },
    {
      id: 2,
      type: 'artisan-spotlight',
      author: 'LocalBox+ Team',
      timestamp: '4 hours ago',
      content: 'Artisan Spotlight: Meet David Martinez, our featured blacksmith this month. His hand-forged pieces combine traditional techniques with modern design. Watch his story! 🔨',
      image: '/api/placeholder/400/300',
      likes: 67,
      comments: 15,
      tags: ['#ArtisanSpotlight', '#Blacksmith', '#DavidMartinez']
    },
    {
      id: 3,
      type: 'user-creation',
      author: 'Mike R.',
      timestamp: '6 hours ago',
      content: 'Tried making coffee with the Mountain Roasters blend from last month\'s box. Best morning routine upgrade ever! ☕️ The flavor notes are incredible.',
      image: '/api/placeholder/400/300',
      likes: 42,
      comments: 12,
      tags: ['#coffee', '#MorningRoutine', '#MountainRoasters']
    },
    {
      id: 4,
      type: 'product-feature',
      author: 'LocalBox+ Team',
      timestamp: '1 day ago',
      content: 'New arrival! These hand-woven baskets by Maria Gonzalez are now available for November boxes. Each one tells a story of traditional craftsmanship. 🧺',
      image: '/api/placeholder/400/300',
      likes: 89,
      comments: 23,
      tags: ['#NewProduct', '#Handwoven', '#MariaGonzalez']
    }
  ]

  const handleLike = (postId: number) => {
    const newLikedPosts = new Set(likedPosts)
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId)
    } else {
      newLikedPosts.add(postId)
    }
    setLikedPosts(newLikedPosts)
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'unboxing':
        return <Camera className="h-4 w-4 text-accent" />
      case 'artisan-spotlight':
        return <Users className="h-4 w-4 text-primary" />
      case 'user-creation':
        return <Heart className="h-4 w-4 text-red-500" />
      case 'product-feature':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      default:
        return <Camera className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <section className="py-16 sm:py-24 bg-bg">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Community Feed
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            See what our community is discovering, creating, and sharing. Join the conversation!
          </p>
        </div>

        {/* Feed Header */}
        <div className="bg-surface rounded-lg p-6 mb-8 shadow-card">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Camera className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <input
                type="text"
                placeholder="Share your LocalBox+ experience..."
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <button className="btn-primary">
              Share
            </button>
          </div>
        </div>

        {/* Feed Posts */}
        <div className="space-y-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-surface rounded-lg shadow-card overflow-hidden">
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-text-primary">{post.author}</h3>
                      {getPostTypeIcon(post.type)}
                      <span className="text-sm text-text-secondary">• {post.timestamp}</span>
                    </div>
                    <p className="text-text-secondary mt-2 leading-relaxed">
                      {post.content}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Post Image */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    {getPostTypeIcon(post.type)}
                    <p className="text-sm text-text-secondary mt-2">Post Image</p>
                  </div>
                </div>
              </div>

              {/* Post Actions */}
              <div className="p-6 pt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors duration-200 ${
                        likedPosts.has(post.id) ? 'text-red-500' : 'text-text-secondary hover:text-red-500'
                      }`}
                    >
                      <Heart 
                        className={`h-5 w-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} 
                      />
                      <span className="text-sm font-medium">
                        {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                      </span>
                    </button>
                    
                    <button className="flex items-center space-x-2 text-text-secondary hover:text-accent transition-colors duration-200">
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 text-text-secondary hover:text-accent transition-colors duration-200">
                      <Share className="h-5 w-5" />
                      <span className="text-sm font-medium">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary">
            Load More Posts
          </button>
        </div>
      </div>
    </section>
  )
}