import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Upload, Volume2, X } from 'lucide-react';
import type { IntroVideoRef } from '../data/deckData';
import { CostumePortrait } from './CostumePortrait';

interface IntroVideoModalProps {
  video: IntroVideoRef;
  attachedUrl?: string;
  onAttachVideo: (id: string, file: File) => void;
  onClose: () => void;
}

export function IntroVideoModal({
  video,
  attachedUrl,
  onAttachVideo,
  onClose,
}: IntroVideoModalProps) {
  const [speaking, setSpeaking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playVoicePreview = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(video.spokenText);
    utter.rate = 0.94;
    utter.pitch = 1.06;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#12080B]/88 backdrop-blur-[3px] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`${video.country} Miss Universe introduction video`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#1A0C10] text-[#FDF6E7] border-2 border-[#D4A23A] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#2A1219] border-b border-[#D4A23A]/35">
          <div>
            <p className="text-[11px] tracking-[0.14em] text-[#F0C764]">
              Miss Universe Introduction Reference
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#FFF9EE] leading-tight">
              {video.country} — {video.shoutout}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video modal"
            className="w-9 h-9 flex items-center justify-center text-[#F0C764] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Stage or Animated Preview Poster */}
        <div className="relative aspect-video w-full bg-[#0E070A] overflow-hidden">
          {attachedUrl ? (
            <video
              src={attachedUrl}
              controls
              autoPlay
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <div className="relative w-full h-full">
              {video.cropSide ? (
                <div className="absolute inset-0 grid grid-cols-12">
                  <div className="col-span-5 h-full relative overflow-hidden">
                    <CostumePortrait
                      src={video.imageSrc}
                      side={video.cropSide}
                      alt={video.country}
                      country={video.country}
                      costume={video.label}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="col-span-7 h-full bg-gradient-to-r from-[#1A090D] via-[#2B1016] to-[#101F33]" />
                </div>
              ) : (
                <img
                  src={video.imageSrc}
                  alt={video.country}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-55"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#14080C]/92 via-[#14080C]/45 to-transparent" />

              <div className="absolute inset-0 flex flex-col items-end justify-center text-right p-8 lg:p-10">
                <p className="text-xs tracking-[0.18em] text-[#F0C764] mb-2">
                  {video.label}
                </p>
                <p className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-none font-bold text-[#FFF9EE] tracking-[0.02em]">
                  {video.shoutout}
                </p>
                <p className="font-display italic text-lg lg:text-xl text-[#F4D58D] mt-3 max-w-md">
                  {video.spokenText}
                </p>
                <p className="text-xs text-[#E4D3B9] mt-4 max-w-sm leading-relaxed">
                  {video.note}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#1B0D11] border-t border-[#D4A23A]/30">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={playVoicePreview}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#8E1B1E] hover:bg-[#AA2327] text-[#FDF6E7] border border-[#F0C764]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" strokeWidth={2} />
              <span>{speaking ? 'Speaking…' : 'Hear Shoutout'}</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onAttachVideo(video.id, file);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white/10 hover:bg-white/18 text-[#F4E7CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#F0C764]" strokeWidth={1.8} />
              <span>{attachedUrl ? 'Replace MP4 Clip' : 'Load Local Clip'}</span>
            </button>
          </div>

          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E8B84B] hover:bg-[#F5CE71] text-[#1B0D11] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </div>
  );
}
