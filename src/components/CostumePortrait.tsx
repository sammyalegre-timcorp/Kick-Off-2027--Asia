import { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { NATIONS } from '../data/deckData';
import { useExportImages } from './ExportImageContext';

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
 * During PPTX export, automatically swaps to a pre-cropped base64 portrait so
 * html-to-image renders crisp head-to-toe images with zero foreignObject clipping.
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
  const exportAssets = useExportImages();

  // Resolve exact pre-cropped base64 portrait during export
  let preCroppedUrl: string | null = null;
  if (exportAssets) {
    const matched = NATIONS.find(
      (n) => n.imageSrc === src && n.cropSide === side
    );
    if (matched && exportAssets.femaleData[matched.id]) {
      preCroppedUrl = exportAssets.femaleData[matched.id];
    } else {
      const matchedMale = NATIONS.find(
        (n) => n.maleImageSrc === src && n.maleCropSide === side
      );
      if (matchedMale && exportAssets.maleData[matchedMale.id]) {
        preCroppedUrl = exportAssets.maleData[matchedMale.id];
      }
    }
  }

  if (failed && !preCroppedUrl) {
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

  if (preCroppedUrl) {
    return (
      <div className={`relative overflow-hidden bg-[#E7DFD2] ${className}`}>
        <img
          src={preCroppedUrl}
          alt={alt}
          className="w-full h-full object-cover object-top select-none"
        />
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
