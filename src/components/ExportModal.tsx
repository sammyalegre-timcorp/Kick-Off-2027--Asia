import { Download, ExternalLink, FileEdit, Sparkles, X } from 'lucide-react';

interface ExportModalProps {
  exportingMode: 'exact' | 'canva' | null;
  progress: { current: number; total: number } | null;
  error: string | null;
  onExportExact: () => void;
  onExportCanva: () => void;
  onClose: () => void;
}

export function ExportModal({
  exportingMode,
  progress,
  error,
  onExportExact,
  onExportCanva,
  onClose,
}: ExportModalProps) {
  const isBusy = exportingMode !== null;
  const pct = progress ? Math.round((progress.current / progress.total) * 100) : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#12080B]/85 backdrop-blur-[2px] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Export presentation"
      onClick={isBusy ? undefined : onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#1C0D12] text-[#FDF6E7] border-2 border-[#D4A23A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#2A1219] border-b border-[#D4A23A]/35">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F0C764] leading-none">
              Export Deck (20 Slides)
            </h2>
            <p className="text-xs text-[#E4D3B9] mt-1">
              Choose PowerPoint exact-look slides or a Canva-editable file
            </p>
          </div>
          <button
            type="button"
            disabled={isBusy}
            onClick={onClose}
            aria-label="Close export modal"
            className="w-9 h-9 flex items-center justify-center text-[#F0C764] hover:text-white hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Option 1: Exact-Look PowerPoint */}
            <div className="bg-[#FDF6E7] text-[#1F1714] p-5 border border-[#D4A23A] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#8E1B1E]">
                  <Sparkles className="w-4 h-4" strokeWidth={1.8} />
                  <span className="text-xs font-semibold">Exact Visual Match</span>
                </div>
                <h3 className="font-display text-2xl font-semibold mt-2 leading-tight">
                  PowerPoint (.pptx)
                </h3>
                <p className="text-xs leading-relaxed text-[#4B3B31] mt-2">
                  Captures every slide at 1920×1080 Full HD with the banderitas &amp; lantern
                  banners, embedded fonts, all 16 pre-cropped costume photos, clickable YouTube
                  intro links, and any loaded MP4 clips plus speaker notes.
                </p>
              </div>
              <button
                type="button"
                disabled={isBusy}
                onClick={onExportExact}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#8E1B1E] hover:bg-[#AA2327] disabled:opacity-60 text-[#FDF6E7] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={2} />
                <span>
                  {exportingMode === 'exact' && progress
                    ? `Exporting ${String(progress.current).padStart(2, '0')} / ${progress.total}…`
                    : 'Download Exact PPTX'}
                </span>
              </button>
            </div>

            {/* Option 2: Canva-Editable Deck */}
            <div className="bg-[#124E42] text-[#FDF6E7] p-5 border border-[#F0C764] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#F0C764]">
                  <FileEdit className="w-4 h-4" strokeWidth={1.8} />
                  <span className="text-xs font-semibold">Editable in Canva</span>
                </div>
                <h3 className="font-display text-2xl font-semibold mt-2 leading-tight">
                  Canva Deck (.pptx)
                </h3>
                <p className="text-xs leading-relaxed text-[#DCEBE7] mt-2">
                  Editable text, banderitas &amp; wave banners, all 16 separate cropped costume
                  photos, clickable YouTube intro links, and loaded MP4 clips. Canva may substitute
                  custom web fonts when editing text.
                </p>
              </div>
              <button
                type="button"
                disabled={isBusy}
                onClick={onExportCanva}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#F0C764] hover:bg-[#FAD986] disabled:opacity-60 text-[#1B0D11] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={2} />
                <span>
                  {exportingMode === 'canva' && progress
                    ? `Building ${String(progress.current).padStart(2, '0')} / ${progress.total}…`
                    : 'Download for Canva'}
                </span>
              </button>
            </div>
          </div>

          {/* Progress strip when active */}
          {isBusy && progress && (
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-1.5 bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#F0C764] transition-all duration-150"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-[11px] text-[#E4D3B9] tabular-nums">
                {exportingMode === 'exact'
                  ? `Capturing slide ${progress.current} of ${progress.total}…`
                  : `Preparing editable Canva slide ${progress.current} of ${progress.total}…`}
              </p>
            </div>
          )}

          {error && (
            <p role="alert" className="text-xs text-[#FFB4AB] bg-[#7A1418]/70 px-3.5 py-2">
              {error}
            </p>
          )}

          {/* Clean Canva upload steps */}
          <div className="bg-[#281219] border border-[#D4A23A]/35 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#E4D3B9] space-y-1">
              <p className="font-semibold text-[#F0C764]">How to import into Canva:</p>
              <p>
                1. Download the file above · 2. Open Canva &amp; click <span className="text-white font-medium">Upload</span> · 3. Drop the <span className="text-white font-medium">.pptx</span> file to open all 20 slides.
              </p>
            </div>
            <a
              href="https://www.canva.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#F0C764] text-[#F0C764] hover:bg-[#F0C764] hover:text-[#1B0D11] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Canva</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
