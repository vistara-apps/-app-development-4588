import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SubscriptionTiers from './components/SubscriptionTiers'
import FeaturedProducts from './components/FeaturedProducts'
import ArtisanStories from './components/ArtisanStories'
import CommunityFeed from './components/CommunityFeed'
import ArtisanDashboard from './components/ArtisanDashboard'
import Footer from './components/Footer'

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'artisan-dashboard'>('home')
  const [selectedTier, setSelectedTier] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-bg">
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView}
      />
      
      {currentView === 'home' ? (
        <>
          <Hero onSubscribe={() => setCurrentView('home')} />
          <SubscriptionTiers 
            selectedTier={selectedTier}
            onTierSelect={setSelectedTier}
          />
          <FeaturedProducts />
          <ArtisanStories />
          <CommunityFeed />
        </>
      ) : (
        <ArtisanDashboard />
      )}
      
      <Footer />
    </div>
  )
}

export default App