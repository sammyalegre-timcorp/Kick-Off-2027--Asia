import { Play } from 'lucide-react';
import { INTRO_VIDEO_REELS, NATIONS, type NationDelegation } from '../../data/deckData';
import { CornerFretwork, HankoSeal } from '../AsianFestivalDecor';
import { CostumePortrait } from '../CostumePortrait';

/* ── SLIDE 07: ALL 8 DELEGATIONS INTERACTIVE GALLERY (WOMEN & MEN) ───────── */
export function SlideNationsGallery({ onJump }: { onJump: (slide: number) => void }) {
  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-7 lg:p-9 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="flex items-end justify-between border-b-2 border-[#8E1B1E] pb-2.5 relative z-10">
        <div className="flex items-center gap-3">
          <HankoSeal label="06" />
          <div>
            <p className="text-[11px] text-[#8E1B1E] font-medium">
              Participating Delegations · Women’s &amp; Men’s Attire
            </p>
            <h2 className="font-display text-[clamp(1.7rem,2.5vw,2.25rem)] leading-tight font-semibold text-[#1F1714]">
              Eight Nations, Sixteen National Costumes
            </h2>
          </div>
        </div>
        <p className="text-xs text-[#665347]">Click any nation to open its entrance spotlight</p>
      </div>

      <div className="grid grid-cols-4 gap-x-4 gap-y-4 my-auto py-2 relative z-10">
        {NATIONS.map((nation) => (
          <button
            key={nation.id}
            type="button"
            onClick={() => onJump(nation.slideNumber)}
            className="group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E1B1E] cursor-pointer"
          >
            {/* Dual Women & Men exact 8:9 portrait pair */}
            <div className="grid grid-cols-2 gap-[2px] border-2 border-[#D4A23A]/80 group-hover:border-[#8E1B1E] bg-[#7A1418] p-[2px] transition-all duration-200 group-hover:-translate-y-0.5 shadow-xs">
              <div className="aspect-[8/9] w-full overflow-hidden">
                <CostumePortrait
                  src={nation.imageSrc}
                  side={nation.cropSide}
                  alt={`${nation.country} women’s ${nation.costumeName}`}
                  country={nation.country}
                  costume={nation.costumeName}
                  className="w-full h-full"
                />
              </div>
              <div className="aspect-[8/9] w-full overflow-hidden">
                <CostumePortrait
                  src={nation.maleImageSrc}
                  side={nation.maleCropSide}
                  alt={`${nation.country} men’s ${nation.maleCostumeName}`}
                  country={nation.country}
                  costume={nation.maleCostumeName}
                  className="w-full h-full"
                />
              </div>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-display text-[17px] font-semibold text-[#1F1714] group-hover:text-[#8E1B1E] transition-colors leading-tight">
                {nation.country}
              </span>
              <span className="text-[10.5px] font-semibold text-[#8E1B1E] tabular-nums">
                {nation.order}
              </span>
            </div>
            <p className="text-[10px] text-[#665347] truncate">
              {nation.costumeName} · {nation.maleCostumeName}
            </p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[#665347] pt-1 relative z-10">
        <span>East Asia · South Asia · Southeast Asia · Central Asia</span>
        <span>Slides 09 – 16 show full Women’s &amp; Men’s attire references &amp; Miss Universe lines</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

const ACCENT_THEME: Record<
  string,
  { text: string; box: string; sealBg: string; border: string }
> = {
  china: {
    text: 'text-[#8E1B1E]',
    box: 'bg-[#7A1418] text-[#FDF6E7]',
    sealBg: 'bg-[#8E1B1E] border-[#F0C764]',
    border: 'border-[#8E1B1E]/55',
  },
  japan: {
    text: 'text-[#163459]',
    box: 'bg-[#102540] text-[#FDF6E7]',
    sealBg: 'bg-[#163459] border-[#F0C764]',
    border: 'border-[#163459]/50',
  },
  'south-korea': {
    text: 'text-[#124E42]',
    box: 'bg-[#124E42] text-[#FDF6E7]',
    sealBg: 'bg-[#124E42] border-[#F0C764]',
    border: 'border-[#124E42]/50',
  },
  india: {
    text: 'text-[#9C3B0C]',
    box: 'bg-[#7D2E0A] text-[#FDF6E7]',
    sealBg: 'bg-[#9C3B0C] border-[#F0C764]',
    border: 'border-[#9C3B0C]/50',
  },
  vietnam: {
    text: 'text-[#8E1B1E]',
    box: 'bg-[#8A5A10] text-[#FDF6E7]',
    sealBg: 'bg-[#8E1B1E] border-[#F0C764]',
    border: 'border-[#B8862B]/60',
  },
  indonesia: {
    text: 'text-[#6B3219]',
    box: 'bg-[#5A2914] text-[#FDF6E7]',
    sealBg: 'bg-[#6B3219] border-[#F0C764]',
    border: 'border-[#6B3219]/50',
  },
  thailand: {
    text: 'text-[#194D30]',
    box: 'bg-[#194D30] text-[#FDF6E7]',
    sealBg: 'bg-[#194D30] border-[#F0C764]',
    border: 'border-[#194D30]/50',
  },
  kazakhstan: {
    text: 'text-[#10475A]',
    box: 'bg-[#0E3947] text-[#FDF6E7]',
    sealBg: 'bg-[#10475A] border-[#F0C764]',
    border: 'border-[#10475A]/50',
  },
};

/* ── SLIDES 09–16: INDIVIDUAL NATION SPOTLIGHT (WOMEN & MEN) ─────────────── */
export function SlideNationDetail({
  nation,
  onJump,
  onOpenVideo,
}: {
  nation: NationDelegation;
  onJump: (slide: number) => void;
  onOpenVideo?: (videoId: string) => void;
}) {
  const theme = ACCENT_THEME[nation.id] ?? ACCENT_THEME.china;

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] px-8 lg:px-10 py-7 lg:py-9 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="gold" />

      <div className="grid grid-cols-12 gap-7 lg:gap-9 h-full items-stretch relative z-10">
        {/* Left Column: Dual Women & Men Portraits at exact 8:9 aspect ratio (zero side crop) */}
        <div className="col-span-6 flex flex-col justify-center min-h-0">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#665347] mb-2">
            <span>National Costume Reference</span>
            <span className={theme.text}>Women’s &amp; Men’s Silhouettes</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="aspect-[8/9] w-full border-2 border-[#D4A23A] p-1 bg-[#7A1418]/90 shadow-md">
                <div className="w-full h-full overflow-hidden bg-[#E7DFD2]">
                  <CostumePortrait
                    src={nation.imageSrc}
                    side={nation.cropSide}
                    alt={`${nation.country} women’s national costume — ${nation.costumeName}`}
                    country={nation.country}
                    costume={nation.costumeName}
                    className="w-full h-full"
                  />
                </div>
              </div>
              <p className="text-[11px] font-semibold text-[#1F1714] mt-2 leading-tight">
                Women · <span className={theme.text}>{nation.costumeName}</span>
              </p>
              <p className="font-display italic text-[11.5px] text-[#5C4B3F] leading-snug mt-0.5 line-clamp-2">
                {nation.costumeSubtitle}
              </p>
            </div>

            <div>
              <div className="aspect-[8/9] w-full border-2 border-[#D4A23A] p-1 bg-[#101F33]/92 shadow-md">
                <div className="w-full h-full overflow-hidden bg-[#E7DFD2]">
                  <CostumePortrait
                    src={nation.maleImageSrc}
                    side={nation.maleCropSide}
                    alt={`${nation.country} men’s national costume — ${nation.maleCostumeName}`}
                    country={nation.country}
                    costume={nation.maleCostumeName}
                    className="w-full h-full"
                  />
                </div>
              </div>
              <p className="text-[11px] font-semibold text-[#1F1714] mt-2 leading-tight">
                Men · <span className={theme.text}>{nation.maleCostumeName}</span>
              </p>
              <p className="font-display italic text-[11.5px] text-[#5C4B3F] leading-snug mt-0.5 line-clamp-2">
                {nation.maleDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Curatorial Costume Notes + Bold Miss Universe Entrance Card */}
        <div className="col-span-6 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between text-xs text-[#665347] border-b-2 border-[#D4A23A]/70 pb-2.5">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 border text-[#FDF6E7] font-display text-xs font-bold tabular-nums shrink-0 ${theme.sealBg}`}
                >
                  {nation.order}
                </span>
                <span>
                  {nation.region} · {nation.capital}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onJump(8)}
                className={`font-medium hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer ${theme.text}`}
              >
                All 8 Nations
              </button>
            </div>

            <h2 className="font-display text-[clamp(2.3rem,3.6vw,3.2rem)] leading-[1.02] font-semibold text-[#1F1714] mt-4">
              {nation.country}
            </h2>
            <p className={`text-[13px] font-semibold mt-1 ${theme.text}`}>
              {nation.signatureValue}
            </p>

            <p className="text-[12.5px] leading-[1.58] text-[#3B2E27] mt-3">
              {nation.silhouetteNote}
            </p>

            <div className={`mt-4 pt-3 border-t ${theme.border}`}>
              <p className={`text-[11px] font-medium tracking-[0.06em] mb-1.5 ${theme.text}`}>
                Key Styling Details (Pair &amp; Team)
              </p>
              <ul className="space-y-1.5 text-[12px] leading-snug text-[#2F241E]">
                {nation.keyElements.map((el) => (
                  <li key={el} className="flex gap-2">
                    <span className={`shrink-0 ${theme.text}`} aria-hidden="true">
                      ◆
                    </span>
                    <span>{el}</span>
                  </li>
                ))}
                <li className="flex gap-2">
                  <span className={`shrink-0 ${theme.text}`} aria-hidden="true">
                    ◆
                  </span>
                  <span>
                    <span className="font-medium">Men’s Accent:</span> {nation.maleDetail}
                  </span>
                </li>
              </ul>
            </div>

            <div className={`grid grid-cols-2 gap-4 mt-4 pt-3 border-t ${theme.border} text-[11.5px]`}>
              <div>
                <p className={`font-medium mb-0.5 ${theme.text}`}>Entrance Props</p>
                <p className="text-[#3B2E27] leading-snug">{nation.entranceProps}</p>
              </div>
              <div>
                <p className={`font-medium mb-0.5 ${theme.text}`}>Music Mood</p>
                <p className="text-[#3B2E27] leading-snug">{nation.musicCue}</p>
              </div>
            </div>
          </div>

          <div className={`${theme.box} border border-[#F0C764] px-5 py-3.5 mt-3`}>
            <div className="flex items-center justify-between gap-3 mb-1">
              <p className="text-[10.5px] tracking-[0.08em] text-[#F0C764]">
                Miss Universe–Style Introduction Script
              </p>
              {onOpenVideo && (
                <button
                  type="button"
                  data-export-link={
                    INTRO_VIDEO_REELS.find((v) => v.id === nation.id)?.youtubeUrl ?? ''
                  }
                  onClick={() => onOpenVideo(nation.id)}
                  className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#1B0D11] bg-[#F0C764] hover:bg-[#FAD986] px-2.5 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-[#1B0D11]" />
                  <span>Intro Clip</span>
                </button>
              )}
            </div>
            <p className="font-display italic text-[18.5px] lg:text-[20px] leading-[1.26] text-[#FFF9EE]">
              {nation.shoutoutLine}
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}
