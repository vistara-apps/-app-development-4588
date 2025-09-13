import React from 'react'
import { MapPin, Calendar, Award, ArrowRight } from 'lucide-react'

export default function ArtisanStories() {
  const artisans = [
    {
      id: 1,
      name: 'Sarah Chen',
      craftType: 'Ceramic Artist',
      location: 'Portland, OR',
      yearsExperience: 8,
      story: 'Sarah discovered pottery during a difficult time in her life. What started as therapy became her passion and livelihood. She draws inspiration from Japanese minimalism and creates pieces that bring tranquility to everyday moments.',
      specialties: ['Functional pottery', 'Glazing techniques', 'Sustainable practices'],
      awards: ['Local Artist of the Year 2023', 'Sustainable Craft Award'],
      image: '/api/placeholder/400/300'
    },
    {
      id: 2,
      name: 'David Martinez',
      craftType: 'Blacksmith',
      location: 'Austin, TX',
      yearsExperience: 15,
      story: 'David learned blacksmithing from his grandfather and has modernized traditional techniques. His work combines functionality with artistic expression, creating pieces that tell stories of heritage and innovation.',
      specialties: ['Decorative ironwork', 'Custom tools', 'Restoration'],
      awards: ['Master Craftsman Certification', 'Heritage Preservation Award'],
      image: '/api/placeholder/400/300'
    },
    {
      id: 3,
      name: 'Mountain Roasters',
      craftType: 'Coffee Roasters',
      location: 'Boulder, CO',
      yearsExperience: 12,
      story: 'Founded by coffee enthusiasts Tom and Lisa, Mountain Roasters sources beans directly from farmers and roasts in small batches. They believe every cup should support both the grower and the community.',
      specialties: ['Single-origin roasting', 'Direct trade', 'Sustainable sourcing'],
      awards: ['Best Local Roaster 2023', 'Fair Trade Champion'],
      image: '/api/placeholder/400/300'
    }
  ]

  return (
    <section id="artisans" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
            Meet Our Artisans
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Every product tells a story. Get to know the talented creators behind your LocalBox+ items.
          </p>
        </div>

        <div className="space-y-16">
          {artisans.map((artisan, index) => (
            <div 
              key={artisan.id} 
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Artisan Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl font-bold text-white">
                          {artisan.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <p className="text-text-secondary">{artisan.craftType}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Artisan Info */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="mb-6">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured Artisan
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-text-primary mb-2">
                    {artisan.name}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-4 text-text-secondary mb-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{artisan.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{artisan.yearsExperience} years experience</span>
                    </div>
                  </div>
                </div>

                <p className="text-text-secondary leading-relaxed mb-6">
                  {artisan.story}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-text-primary mb-2">Specialties</h4>
                    <ul className="space-y-1">
                      {artisan.specialties.map((specialty, i) => (
                        <li key={i} className="text-sm text-text-secondary">• {specialty}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-primary mb-2">Recognition</h4>
                    <ul className="space-y-1">
                      {artisan.awards.map((award, i) => (
                        <li key={i} className="text-sm text-text-secondary flex items-start space-x-1">
                          <Award className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                          <span>{award}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button className="btn-primary inline-flex items-center space-x-2">
                  <span>View {artisan.name}'s Products</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="btn-secondary">
            Meet All Our Artisans
          </button>
        </div>
      </div>
    </section>
  )
}