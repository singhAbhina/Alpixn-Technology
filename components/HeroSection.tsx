'use client'

import { ArrowRight } from 'lucide-react'

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 lg:px-12 py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-dark-blue">
        {/* Crypto Icons and Letters Pattern */}
        <div className="absolute inset-0 opacity-15">
          <div className="grid grid-cols-20 gap-6 h-full w-full p-12">
            {Array.from({ length: 200 }).map((_, i) => {
              const symbols = ['₿', 'Ξ', 'Ł', 'X', 'B', 'D', 'L', 'O', 'E', 'T']
              const symbol = symbols[i % symbols.length]
              // Deterministic size and opacity based on index
              const size = 12 + (i % 3) * 4
              const opacity = 0.2 + ((i % 5) / 10)
              return (
                <div 
                  key={i} 
                  className="text-blue-400 font-bold flex items-center justify-center"
                  style={{
                    fontSize: `${size}px`,
                    opacity: opacity,
                  }}
                >
                  {symbol}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-white/80 text-sm lg:text-base mb-4">
          Exceptional NodeJS Development for Ambitious Projects
        </p>
        
        <h1 
          className="mb-6"
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: '36px',
            lineHeight: '100%',
            letterSpacing: '0%',
            textAlign: 'center',
          }}
        >
          <span className="text-blue-300">Futuristic</span>{' '}
          <span className="text-white">Node Js Development Company</span>
        </h1>
        
        <p 
          className="text-white/90 mb-10 max-w-2xl mx-auto"
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 500,
            fontSize: '20px',
            lineHeight: '160%',
            letterSpacing: '0%',
            textAlign: 'center',
          }}
        >
          Elevate your projects with Jellyfish Technologies, a premier Node.js development company. 
          Our elite experts convert your ideas into high-performance solutions, delivering unparalleled 
          innovation and precision for your success.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="bg-accent-blue hover:bg-blue-600 text-white px-8 py-4 rounded-md font-semibold transition-colors flex items-center gap-2 text-base">
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-md font-semibold transition-colors text-base">
            Book a Call With Our Expert
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

