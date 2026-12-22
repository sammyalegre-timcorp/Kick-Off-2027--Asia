import { ExternalLink, Play } from 'lucide-react';
import {
  COMPILATION_YOUTUBE_URL,
  INTRO_VIDEO_REELS,
  type IntroVideoRef,
} from '../../data/deckData';
import { CornerFretwork, FloatingPetals } from '../AsianFestivalDecor';
import { CostumePortrait } from '../CostumePortrait';
import { useExportImages } from '../ExportImageContext';

interface SlideIntroVideosProps {
  onOpenVideo?: (videoId: string) => void;
  attachedVideos?: Record<string, string>;
}

/**
 * SLIDE 07: Dark broadcast reel showcasing Miss Universe–style country shoutouts
 * ("PHILIPPINES!", "JAPAN!", and all 8 participating Asian nations).
 */
export function SlideIntroVideos({
  onOpenVideo = () => {},
  attachedVideos = {},
}: SlideIntroVideosProps) {
  const exportAssets = useExportImages();
  const featured = INTRO_VIDEO_REELS[0]; // Philippines callback
  const nations = INTRO_VIDEO_REELS.slice(1); // 8 Asian countries
  const featuredSrc =
    exportAssets && exportAssets.voyageData ? exportAssets.voyageData : featured.imageSrc;

  const renderCard = (v: IntroVideoRef) => {
    const hasClip = Boolean(attachedVideos[v.id]);
    return (
      <button
        key={v.id}
        type="button"
        data-export-link={v.youtubeUrl}
        onClick={() => onOpenVideo(v.id)}
        className="group relative aspect-video w-full overflow-hidden border border-[#D4A23A]/65 hover:border-[#F0C764] bg-[#241016] text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0C764]"
      >
        {v.cropSide && (
          <div className="absolute inset-y-0 left-0 w-[44%] h-full overflow-hidden">
            <CostumePortrait
              src={v.imageSrc}
              side={v.cropSide}
              alt={v.country}
              country={v.country}
              costume={v.label}
              className="w-full h-full"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1B0B10]/82 to-[#14090D]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14090D]/92 via-transparent to-transparent" />

        <div className="relative z-10 h-full p-3 flex flex-col justify-between items-end text-right">
          <div className="flex items-center gap-1.5 text-[10px] text-[#F0C764]">
            {hasClip && <span className="font-semibold">Clip Ready</span>}
            <span className="w-7 h-7 flex items-center justify-center bg-[#8E1B1E]/92 border border-[#F0C764]/80 group-hover:bg-[#B8252A] transition-colors">
              <Play className="w-3.5 h-3.5 fill-[#FDF6E7] text-[#FDF6E7] ml-0.5" />
            </span>
          </div>

          <div className="max-w-[66%]">
            <p className="text-[9.5px] text-[#E4D3B9] leading-none">{v.country}</p>
            <p className="font-display text-lg lg:text-[20px] font-bold text-[#FFF9EE] leading-tight mt-0.5">
              {v.shoutout}
            </p>
            <p className="text-[9.5px] text-[#F4D58D] truncate">{v.label}</p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="relative w-full h-full bg-[#150A0E] text-[#FDF6E7] px-8 lg:px-10 py-6 lg:py-8 flex flex-col justify-between overflow-hidden">
      <FloatingPetals count={7} />
      <CornerFretwork tone="gold" />

      {/* Header */}
      <div className="relative z-10 flex items-end justify-between gap-4 border-b border-[#D4A23A]/45 pb-2.5">
        <div>
          <p className="text-[11px] tracking-[0.12em] text-[#F0C764]">
            06 · Stage Reference Reel · Click Any Card to Preview or Load Video
          </p>
          <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.35rem)] leading-tight font-semibold text-[#FFF9EE] mt-0.5">
            Miss Universe Country Introductions
          </h2>
        </div>

        <a
          href={COMPILATION_YOUTUBE_URL}
          data-export-link={COMPILATION_YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#E8B84B] hover:bg-[#F5CE71] text-[#1B0D11] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Full Compilation on YouTube</span>
          <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
        </a>
      </div>

      {/* Main Content: Featured Philippines Card + 8 Country Video Cards */}
      <div className="relative z-10 grid grid-cols-12 gap-4 my-auto py-2 items-stretch">
        {/* Left Featured Lead: Philippines */}
        <button
          type="button"
          data-export-link={featured.youtubeUrl}
          onClick={() => onOpenVideo(featured.id)}
          className="col-span-4 group relative overflow-hidden border-2 border-[#F0C764] bg-[#1D0D13] text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F0C764] flex flex-col justify-between p-5"
        >
          <img
            src={featuredSrc}
            alt="Philippines voyage bridge reference"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14080C]/95 via-[#1B0C11]/55 to-[#14080C]/45" />

          <div className="relative z-10 flex items-center justify-between w-full">
            <span className="text-[10.5px] tracking-[0.14em] text-[#F0C764]">
              Featured Reference
            </span>
            <span className="w-10 h-10 flex items-center justify-center bg-[#8E1B1E] border border-[#F0C764] group-hover:bg-[#B8252A] transition-colors">
              <Play className="w-4 h-4 fill-[#FDF6E7] text-[#FDF6E7] ml-0.5" />
            </span>
          </div>

          <div className="relative z-10 mt-auto">
            <p className="text-xs text-[#F4D58D]">{featured.label}</p>
            <p className="font-display text-4xl font-bold text-[#FFF9EE] leading-none mt-1.5">
              {featured.shoutout}
            </p>
            <p className="text-[11.5px] leading-relaxed text-[#E8D7B9] mt-2.5">
              {featured.note}
            </p>
            <p className="text-[10.5px] font-medium text-[#F0C764] mt-3">
              {attachedVideos[featured.id]
                ? 'Local clip loaded · Click to play'
                : 'Preview voice · Load MP4 · Open YouTube →'}
            </p>
          </div>
        </button>

        {/* Right 2×4 Grid: All 8 Participating Asian Nations */}
        <div className="col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-3 content-between">
          {nations.map(renderCard)}
        </div>
      </div>

      {/* Footer note */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#DECDA9] pt-1">
        <span>Tip: Load downloaded MP4 clips inside any card for seamless offline playback on event day.</span>
        <span>9 intro references · 100% stage-ready cues</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}
