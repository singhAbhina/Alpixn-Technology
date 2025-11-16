'use client'

const LogoStrip = () => {
  const logos = Array.from({ length: 20 })
  
  return (
    <div className="w-full bg-dark-blue py-6 overflow-hidden border-t border-blue-800/30">
      <div className="flex items-center gap-8 animate-scroll">
        {logos.map((_, i) => (
          <div key={i} className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16c-1.657 0-3.198-.5-4.48-1.337l1.702-1.702A2 2 0 018 12h4a2 2 0 002-2v-.268A5.97 5.97 0 0114 10a5.97 5.97 0 01-1.356-3.119c.246-.255.485-.517.707-.785a6.012 6.012 0 011.912 2.706 6.01 6.01 0 01-1.912 2.706c-.222.268-.461.53-.707.785A5.973 5.973 0 0110 16z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-white/60 font-semibold text-sm whitespace-nowrap">
              LOGOIPSUM
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LogoStrip

