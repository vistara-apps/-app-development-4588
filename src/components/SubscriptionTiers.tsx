import React from 'react'
import { Check, Star, Crown, Gift } from 'lucide-react'

interface SubscriptionTiersProps {
  selectedTier: string | null
  onTierSelect: (tier: string) => void
}

export default function SubscriptionTiers({ selectedTier, onTierSelect }: SubscriptionTiersProps) {
  const tiers = [
    {
      id: 'discovery',
      name: 'Discovery',
      price: 30,
      icon: Gift,
      description: 'Perfect for beginners',
      features: [
        '3-4 curated products',
        'Artisan story cards',
        'Monthly delivery',
        'Community access',
        'Free shipping'
      ],
      popular: false
    },
    {
      id: 'artisan',
      name: 'Artisan',
      price: 50,
      icon: Star,
      description: 'Most popular choice',
      features: [
        '5-6 premium products',
        'Detailed artisan stories',
        'Monthly delivery',
        'Priority customer support',
        'Exclusive products',
        'Free shipping'
      ],
      popular: true
    },
    {
      id: 'collector',
      name: 'Collector',
      price: 80,
      icon: Crown,
      description: 'For true enthusiasts',
      features: [
        '7-8 exclusive products',
        'Video artisan stories',
        'Monthly delivery',
        'VIP customer support',
        'Limited edition items',
        'Early access to products',
        'Free shipping'
      ],
      popular: false
    }
  ]

  return (
    <section id="subscriptions" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Choose Your Box
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Select the perfect subscription tier for your local discovery journey. 
            All plans include carefully curated products and artisan stories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {tiers.map((tier) => {
            const Icon = tier.icon
            const isSelected = selectedTier === tier.id
            
            return (
              <div
                key={tier.id}
                className={`relative card cursor-pointer transition-all duration-200 hover:shadow-xl ${
                  tier.popular ? 'ring-2 ring-primary' : ''
                } ${
                  isSelected ? 'ring-2 ring-accent shadow-xl' : ''
                }`}
                onClick={() => onTierSelect(tier.id)}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <Icon className={`h-12 w-12 mx-auto mb-4 ${
                    tier.popular ? 'text-primary' : 'text-accent'
                  }`} />
                  <h3 className="text-2xl font-bold text-text-primary mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-text-secondary mb-4">{tier.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-text-primary">${tier.price}</span>
                    <span className="text-text-secondary ml-1">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  className={`w-full py-3 px-6 rounded-md font-medium transition-colors duration-200 ${
                    tier.popular 
                      ? 'bg-primary text-white hover:opacity-90' 
                      : 'bg-accent text-white hover:opacity-90'
                  }`}
                >
                  {isSelected ? 'Selected' : 'Choose Plan'}
                </button>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-text-secondary mb-4">
            Cancel anytime • No commitment • Free shipping on all plans
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Start Your Subscription
          </button>
        </div>
      </div>
    </section>
  )
}