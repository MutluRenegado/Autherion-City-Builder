import React from 'react';

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', showText = false }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="/images/logo.png" 
        alt="AtherionHQ Logo" 
        className="w-full h-full object-contain drop-shadow-lg"
        loading="eager"
      />
    </div>
  );
};
