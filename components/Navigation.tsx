'use client'

import { ChevronDown } from 'lucide-react'

const Navigation = () => {
  const navItems = [
    { label: 'Home', hasDropdown: false },
    { label: 'About', hasDropdown: false },
    { label: 'Offshore Developer', hasDropdown: true },
    { label: 'Products', hasDropdown: true },
    { label: 'Our Expertise', hasDropdown: true },
    { label: 'Technologies', hasDropdown: true },
    { label: 'Resources', hasDropdown: true },
  ]

  return (
    <nav className="w-full px-6 lg:px-12 py-4 flex items-center justify-between bg-transparent absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">A</span>
        </div>
        <div className="flex flex-col">
          <span className="text-white font-bold text-lg">AVALPIXN</span>
          <span className="text-blue-300 text-xs">DO MORE WITH LESS</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-6">
        {navItems.map((item) => (
          <div key={item.label} className="flex items-center gap-1 cursor-pointer group">
            <span className="text-white hover:text-blue-300 transition-colors text-sm">
              {item.label}
            </span>
            {item.hasDropdown && (
              <ChevronDown className="w-4 h-4 text-white group-hover:text-blue-300 transition-colors" />
            )}
          </div>
        ))}
      </div>

      <button className="bg-accent-blue hover:bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-colors text-sm">
        Contact Us
      </button>
    </nav>
  )
}

export default Navigation

