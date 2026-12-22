import { useDeckContent } from './DeckContentContext';
import { SlideIntroVideos } from './slides/IntroVideosSlide';
import {
  SlideAwarding,
  SlideBonusGames,
  SlideClosing,
  SlideConcept,
  SlideCover,
  SlideGames,
  SlideLeadership,
  SlideParadeFormat,
  SlideProgram,
  SlideVoyageBridge,
} from './slides/NarrativeSlides';
import { SlideNationDetail, SlideNationsGallery } from './slides/NationSlides';

interface SlideRendererProps {
  slideNumber: number;
  onJump?: (slide: number) => void;
  onOpenVideo?: (videoId: string) => void;
  attachedVideos?: Record<string, string>;
}

/**
 * Single source of truth for rendering any slide (1–20).
 * Shared by both the live interactive presentation stage and the pixel-exact PPTX exporter.
 */
export function SlideRenderer({
  slideNumber,
  onJump = () => {},
  onOpenVideo,
  attachedVideos,
}: SlideRendererProps) {
  const deck = useDeckContent();

  switch (slideNumber) {
    case 1:
      return <SlideCover onJump={onJump} />;
    case 2:
      return <SlideConcept />;
    case 3:
      return <SlideVoyageBridge />;
    case 4:
      return <SlideProgram />;
    case 5:
      return <SlideLeadership />;
    case 6:
      return <SlideParadeFormat />;
    case 7:
      return <SlideIntroVideos onOpenVideo={onOpenVideo} attachedVideos={attachedVideos} />;
    case 8:
      return <SlideNationsGallery onJump={onJump} />;
    case 17:
      return <SlideGames />;
    case 18:
      return <SlideBonusGames />;
    case 19:
      return <SlideAwarding />;
    case 20:
      return <SlideClosing onJump={onJump} />;
    default: {
      const nation = deck.nations.find((n) => n.slideNumber === slideNumber);
      return nation ? (
        <SlideNationDetail nation={nation} onJump={onJump} onOpenVideo={onOpenVideo} />
      ) : (
        <SlideCover onJump={onJump} />
      );
    }
  }
}
