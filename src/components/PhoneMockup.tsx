interface PhoneMockupProps {
  children: React.ReactNode;
  className?: string;
  scale?: number;
}

export function PhoneMockup({ children, className = "", scale = 1 }: PhoneMockupProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Phone frame */}
      <div className="relative mx-auto w-fit">
        {/* Phone bezel/border - adds padding around the screen */}
        <div 
          className="relative bg-gray-900 rounded-[3rem] p-2 shadow-2xl shadow-gray-900/20"
          style={{ transform: `scale(${scale})`, transformOrigin: 'top center' }}
        >
          {/* Screen - exact dimensions for Figma imports (375x812) */}
          <div className="bg-white rounded-[2.5rem] overflow-hidden relative" style={{ width: '375px', height: '812px' }}>
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-20" />
            
            {/* Content container - Figma screens expect exactly 375x812 */}
            <div className="absolute inset-0" style={{ width: '375px', height: '812px' }}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
