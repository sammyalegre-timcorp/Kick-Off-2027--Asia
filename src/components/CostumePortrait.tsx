import { useState } from 'react';
import { Globe2 } from 'lucide-react';

interface CostumePortraitProps {
  src: string;
  side: 'left' | 'right';
  alt: string;
  country: string;
  costume: string;
  className?: string;
}

/**
 * Displays one exact half (8:9 aspect ratio) of a paired 16:9 studio diptych.
 * Using matching aspect-[8/9] containers preserves full head-to-toe framing with zero side cropping.
 */
export function CostumePortrait({
  src,
  side,
  alt,
  country,
  costume,
  className = '',
}: CostumePortraitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#E7DFD2] text-[#5C5349] p-4 text-center ${className}`}
      >
        <Globe2 className="w-6 h-6 mb-2 opacity-50" strokeWidth={1.35} />
        <p className="font-display text-lg font-semibold text-[#1F1714] leading-tight">{country}</p>
        <p className="text-[10px] mt-1 text-[#5C5349] leading-tight">{costume}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E7DFD2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`absolute inset-y-0 w-[200%] max-w-none h-full object-cover object-top select-none ${
          side === 'left' ? 'left-0' : 'right-0'
        }`}
      />
    </div>
  );
}
