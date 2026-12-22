import { X } from 'lucide-react';
import { DECK_IMAGES, SLIDES } from '../data/deckData';
import { CostumePortrait } from './CostumePortrait';
import { useDeckContent } from './DeckContentContext';

interface SlideOverviewModalProps {
  currentSlide: number;
  onSelect: (slideNumber: number) => void;
  onClose: () => void;
}

export function SlideOverviewModal({
  currentSlide,
  onSelect,
  onClose,
}: SlideOverviewModalProps) {
  const deck = useDeckContent();
  return (
    <div
      className="fixed inset-0 z-50 bg-[#12080B]/85 backdrop-blur-[2px] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Slide overview"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[86vh] bg-[#1D0F14] text-[#FDF6E7] flex flex-col overflow-hidden border-2 border-[#D4A23A]/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#D4A23A]/35 bg-[#2A1219]">
          <div>
            <h2 className="font-display text-2xl font-semibold leading-none text-[#F0C764]">
              Slide Overview
            </h2>
            <p className="text-xs text-[#E4D3B9] mt-1 tabular-nums">
              20 slides · Select a slide to jump directly
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide overview"
            className="w-10 h-10 flex items-center justify-center text-[#E8B84B] hover:text-[#FDF6E7] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-6 overflow-y-auto bg-asian-hall">
          {SLIDES.map((s) => {
            const nation = deck.nations.find((n) => n.slideNumber === s.number);
            const title = deck.slidesMeta[s.number]?.shortTitle ?? s.shortTitle;
            const isActive = s.number === currentSlide;
            const isDark = s.number === 1 || s.number === 3 || s.number === 7 || s.number === 20;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  onSelect(s.number);
                  onClose();
                }}
                className="group text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0C764]"
              >
                <div
                  className={`aspect-video w-full relative overflow-hidden border-2 ${
                    isActive
                      ? 'border-[#F0C764] ring-2 ring-[#F0C764]/45'
                      : 'border-[#D4A23A]/35 group-hover:border-[#F0C764]'
                  } ${isDark ? 'bg-[#1C0B0F]' : 'bg-[#FDF6E7]'}`}
                >
                  {s.number === 1 || s.number === 20 ? (
                    <>
                      <img
                        src={DECK_IMAGES.heroExpo}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-[#1A090D]/45" />
                    </>
                  ) : s.number === 3 ? (
                    <>
                      <img
                        src={DECK_IMAGES.voyageBridge}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 bg-[#1A090D]/40" />
                    </>
                  ) : nation ? (
                    <div className="w-full h-full grid grid-cols-2 bg-[#7A1418] gap-[1px]">
                      <div className="w-full h-full overflow-hidden">
                        <CostumePortrait
                          src={nation.imageSrc}
                          side={nation.cropSide}
                          alt={`${nation.country} women`}
                          country={nation.country}
                          costume={nation.costumeName}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="w-full h-full overflow-hidden">
                        <CostumePortrait
                          src={nation.maleImageSrc}
                          side={nation.maleCropSide}
                          alt={`${nation.country} men`}
                          country={nation.country}
                          costume={nation.maleCostumeName}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full p-2.5 flex flex-col justify-between bg-[#FDF6E7]">
                      <span className="inline-flex items-center justify-center w-4 h-4 bg-[#8E1B1E] text-[#FDF6E7] text-[8px] font-bold tabular-nums">
                        {String(s.number).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xs font-semibold text-[#1F1714] leading-tight">
                        {title}
                      </span>
                    </div>
                  )}

                  {(s.number === 1 || s.number === 3 || s.number === 7 || s.number === 20) && (
                    <div className="absolute inset-0 p-2 flex flex-col justify-end">
                      <span className="font-display text-[11px] font-semibold text-[#F0C764] leading-tight">
                        {title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px]">
                  <span
                    className={`truncate ${
                      isActive ? 'font-semibold text-[#F0C764]' : 'text-[#EFE3CE]'
                    }`}
                  >
                    {title}
                  </span>
                  <span className="text-[#D4A23A] tabular-nums shrink-0">
                    {String(s.number).padStart(2, '0')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
