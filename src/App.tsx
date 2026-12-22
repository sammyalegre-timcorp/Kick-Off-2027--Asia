import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Grid3X3,
  Maximize2,
  Minimize2,
  Pencil,
} from 'lucide-react';
import { LanternGarland } from './components/AsianFestivalDecor';
import { DeckContentProvider } from './components/DeckContentContext';
import { ExportModal } from './components/ExportModal';
import { IntroVideoModal } from './components/IntroVideoModal';
import { SlideEditorDrawer } from './components/SlideEditorDrawer';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { SlideRenderer } from './components/SlideRenderer';
import {
  clearDeckContent,
  createDefaultDeckContent,
  loadDeckContent,
  saveDeckContent,
  type DeckContent,
} from './data/deckContent';
import { NAV_SECTIONS, SLIDES } from './data/deckData';
import { exportCanvaEditablePptx } from './utils/canvaExport';
import { exportProposalPptx } from './utils/pptxExport';

const TOTAL_SLIDES = SLIDES.length;

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [deck, setDeck] = useState<DeckContent>(() => loadDeckContent());
  const [showOverview, setShowOverview] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [attachedVideos, setAttachedVideos] = useState<Record<string, string>>({});
  const [attachedFiles, setAttachedFiles] = useState<Record<string, File>>({});
  const [exportingMode, setExportingMode] = useState<'exact' | 'canva' | null>(null);
  const [exportProgress, setExportProgress] = useState<{ current: number; total: number } | null>(
    null
  );
  const [exportError, setExportError] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const attachedRef = useRef<Record<string, string>>({});

  useEffect(() => {
    saveDeckContent(deck);
  }, [deck]);

  useEffect(() => {
    attachedRef.current = attachedVideos;
  }, [attachedVideos]);

  // Revoke any created object URLs when unmounting
  useEffect(() => {
    return () => {
      Object.values(attachedRef.current).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const baseMeta = SLIDES[currentSlide - 1] ?? SLIDES[0];
  const activeMeta = {
    ...baseMeta,
    shortTitle: deck.slidesMeta[currentSlide]?.shortTitle ?? baseMeta.shortTitle,
    speakerNotes: deck.slidesMeta[currentSlide]?.speakerNotes ?? baseMeta.speakerNotes,
  };
  const activeVideo = activeVideoId
    ? deck.introVideos.reels.find((v) => v.id === activeVideoId) ?? null
    : null;

  const handleResetAllContent = useCallback(() => {
    clearDeckContent();
    setDeck(createDefaultDeckContent());
  }, []);

  const handleAttachVideo = useCallback((id: string, file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setAttachedVideos((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: objectUrl };
    });
    setAttachedFiles((prev) => ({ ...prev, [id]: file }));
  }, []);

  const goTo = useCallback((slide: number) => {
    setCurrentSlide(Math.min(Math.max(slide, 1), TOTAL_SLIDES));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => (prev < TOTAL_SLIDES ? prev + 1 : prev));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) return;

      if (e.key === 'Escape') {
        if (exportingMode) return;
        if (showExport) setShowExport(false);
        else if (activeVideoId) setActiveVideoId(null);
        else if (showOverview) setShowOverview(false);
        else if (showEditor) setShowEditor(false);
        else if (showNotes) setShowNotes(false);
        return;
      }

      if (showOverview || showExport || activeVideoId) return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'g') {
        setShowOverview(true);
      } else if (e.key.toLowerCase() === 'e') {
        setShowEditor((prev) => !prev);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      } else if (e.key === 'Home') {
        goTo(1);
      } else if (e.key === 'End') {
        goTo(TOTAL_SLIDES);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideoId, exportingMode, goNext, goPrev, goTo, showEditor, showExport, showNotes, showOverview, toggleFullscreen]);

  const handleExportExact = async () => {
    setExportError(null);
    setExportingMode('exact');
    setExportProgress({ current: 1, total: TOTAL_SLIDES });
    try {
      await exportProposalPptx(
        (current, total) => {
          setExportProgress({ current, total });
        },
        attachedFiles,
        deck
      );
    } catch {
      setExportError('Exact PPTX export failed. Please try again.');
    } finally {
      setExportingMode(null);
      setExportProgress(null);
    }
  };

  const handleExportCanva = async () => {
    setExportError(null);
    setExportingMode('canva');
    setExportProgress({ current: 1, total: TOTAL_SLIDES });
    try {
      await exportCanvaEditablePptx(
        (current, total) => {
          setExportProgress({ current, total });
        },
        attachedFiles,
        deck
      );
    } catch {
      setExportError('Canva export failed. Please try again.');
    } finally {
      setExportingMode(null);
      setExportProgress(null);
    }
  };

  const progressPct = (currentSlide / TOTAL_SLIDES) * 100;

  return (
    <DeckContentProvider value={deck}>
      <div
        ref={stageRef}
        className="h-screen w-screen overflow-hidden flex flex-col bg-asian-hall text-[#FDF6E7] relative"
      >
      {/* Top Bar — Strict 3-zone contract styled in Imperial Lacquer & Gold */}
      {!isFullscreen && (
        <header className="relative z-30 flex items-center justify-between gap-8 px-6 lg:px-10 h-15 shrink-0 border-b border-[#D4A23A]/35 bg-[#1B0D11]/95 backdrop-blur-[2px]">
          <button
            type="button"
            onClick={() => goTo(1)}
            className="font-display text-2xl font-semibold tracking-[0.01em] text-[#F0C764] hover:text-[#FDF6E7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Asian Expo 2027
          </button>

          <nav
            aria-label="Presentation sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E5D5BA]"
          >
            {NAV_SECTIONS.map((sec) => {
              const active = activeMeta.section === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goTo(sec.slide)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#F0C764] border-[#F0C764]'
                      : 'border-transparent hover:text-[#FDF6E7]'
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setExportError(null);
                setShowExport(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#1B0D11] bg-[#E8B84B] hover:bg-[#F5CE71] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Export</span>
            </button>
          </div>
        </header>
      )}

      {/* Main Workspace: 16:9 Slide Stage + Optional Slide Editor Drawer */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        <main
          className={`flex-1 min-w-0 min-h-0 flex flex-col items-center justify-center relative ${
            isFullscreen ? 'px-2 pb-2 pt-0' : 'px-4 pb-3 pt-0 lg:px-8 lg:pb-4'
          }`}
        >
          <div className="w-full shrink-0 -mb-2 z-20">
            <LanternGarland compact={isFullscreen} />
          </div>

          <div
            className={`relative w-full flex-1 min-h-0 flex items-center justify-center ${
              isFullscreen ? 'max-w-[1440px]' : showEditor ? 'max-w-[960px]' : 'max-w-[1140px]'
            }`}
          >
            <div className="w-full aspect-video max-h-full relative overflow-hidden border-2 border-[#D4A23A]/75 shadow-[0_18px_50px_rgba(0,0,0,0.55)] bg-[#FDF6E7]">
              <div key={currentSlide} className="w-full h-full animate-slide-enter">
                <SlideRenderer
                  slideNumber={currentSlide}
                  onJump={goTo}
                  onOpenVideo={(id) => setActiveVideoId(id)}
                  attachedVideos={attachedVideos}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={goPrev}
              disabled={currentSlide === 1}
              aria-label="Previous slide"
              className="hidden xl:flex absolute -left-10 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center text-[#E8B84B] hover:text-[#FDF6E7] transition-colors cursor-pointer disabled:opacity-20 disabled:cursor-default"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={goNext}
              disabled={currentSlide === TOTAL_SLIDES}
              aria-label="Next slide"
              className="hidden xl:flex absolute -right-10 top-1/2 -translate-y-1/2 w-9 h-9 items-center justify-center text-[#E8B84B] hover:text-[#FDF6E7] transition-colors cursor-pointer disabled:opacity-20 disabled:cursor-default"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={1.6} />
            </button>
          </div>

          {exportError && (
            <div
              role="alert"
              className="absolute top-14 right-6 z-30 bg-[#9E1B20] text-[#FDF6E7] border border-[#F0C764]/60 text-xs px-4 py-2.5 flex items-center gap-3"
            >
              <span>{exportError}</span>
              <button
                type="button"
                onClick={() => setExportError(null)}
                className="underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </main>

        {showEditor && !isFullscreen && (
          <SlideEditorDrawer
            slideNumber={currentSlide}
            deck={deck}
            onChange={setDeck}
            onResetAll={handleResetAllContent}
            onClose={() => setShowEditor(false)}
          />
        )}
      </div>

      {/* Collapsible Speaker Notes Drawer */}
      {showNotes && (
        <aside
          aria-label="Presenter speaker notes"
          className="shrink-0 bg-[#241016] border-t border-[#D4A23A]/35 px-6 lg:px-10 py-3"
        >
          <div className="max-w-[1140px] mx-auto flex items-start justify-between gap-6">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#F0C764] tracking-[0.04em]">
                Speaker Notes · Slide {String(currentSlide).padStart(2, '0')} — {activeMeta.shortTitle}
              </p>
              <p className="text-[13px] leading-relaxed text-[#EFE3CE] mt-1 max-w-4xl">
                {activeMeta.speakerNotes}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              className="text-xs text-[#E8B84B] hover:text-[#FDF6E7] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Hide
            </button>
          </div>
        </aside>
      )}

      {/* Bottom Presenter Control Strip */}
      <footer className="shrink-0 h-13 flex flex-col justify-between bg-[#1B0D11] text-[#F4E7CC] border-t border-[#D4A23A]/30">
        <div
          className="w-full h-[3px] flex cursor-pointer bg-[#3A1B22]"
          role="progressbar"
          aria-valuenow={currentSlide}
          aria-valuemin={1}
          aria-valuemax={TOTAL_SLIDES}
          aria-label="Presentation progress"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            goTo(Math.max(1, Math.ceil(pct * TOTAL_SLIDES)));
          }}
        >
          <div
            className="h-full bg-gradient-to-r from-[#B8252A] via-[#D4A23A] to-[#F0C764] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex-1 flex items-center justify-between gap-4 px-4 lg:px-10">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentSlide === 1}
              aria-label="Previous slide"
              className="w-8 h-8 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 disabled:cursor-default transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={currentSlide === TOTAL_SLIDES}
              aria-label="Next slide"
              className="w-8 h-8 flex items-center justify-center hover:bg-white/10 disabled:opacity-30 disabled:cursor-default transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <span className="text-xs tabular-nums font-semibold text-[#F0C764] ml-1 whitespace-nowrap">
              {String(currentSlide).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline text-xs ml-2 text-[#DECDA9] truncate max-w-[180px]">
              {activeMeta.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowEditor((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showEditor
                  ? 'bg-[#8E1B1E] text-[#FDF6E7]'
                  : 'hover:bg-white/10 text-[#F4E7CC]'
              }`}
            >
              <Pencil className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.75} />
              <span>Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium hover:bg-white/10 text-[#F4E7CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Grid3X3 className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.75} />
              <span>Slides</span>
            </button>
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showNotes
                  ? 'bg-[#8E1B1E] text-[#FDF6E7]'
                  : 'hover:bg-white/10 text-[#F4E7CC]'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.75} />
              <span>Notes</span>
            </button>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium hover:bg-white/10 text-[#F4E7CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.75} />
                  <span>Exit</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.75} />
                  <span>Present</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {showOverview && (
        <SlideOverviewModal
          currentSlide={currentSlide}
          onSelect={goTo}
          onClose={() => setShowOverview(false)}
        />
      )}

      {showExport && (
        <ExportModal
          exportingMode={exportingMode}
          progress={exportProgress}
          error={exportError}
          onExportExact={() => void handleExportExact()}
          onExportCanva={() => void handleExportCanva()}
          onClose={() => setShowExport(false)}
        />
      )}

      {activeVideo && (
        <IntroVideoModal
          video={activeVideo}
          attachedUrl={attachedVideos[activeVideo.id]}
          onAttachVideo={handleAttachVideo}
          onClose={() => setActiveVideoId(null)}
        />
      )}
      </div>
    </DeckContentProvider>
  );
}
