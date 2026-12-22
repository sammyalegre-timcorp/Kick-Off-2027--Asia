import { toJpeg } from 'html-to-image';
import PptxGenJS from 'pptxgenjs';
import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import { DeckContentProvider } from '../components/DeckContentContext';
import { ExportImageProvider } from '../components/ExportImageContext';
import { SlideRenderer } from '../components/SlideRenderer';
import { createDefaultDeckContent, type DeckContent } from '../data/deckContent';
import { SLIDES } from '../data/deckData';
import { loadExportAssetBundle } from './exportAssets';

const CAPTURE_WIDTH = 1280;
const CAPTURE_HEIGHT = 720;
const MAX_EMBED_VIDEO_BYTES = 25 * 1024 * 1024; // 25 MB safety cap

function nextFrame(): Promise<void> {
  return new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 4000);
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode failures for fallback-handled images
        }
      }
    })
  );
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Failed to read video file'));
    reader.readAsDataURL(file);
  });
}

function detectVideoExtn(file: File): string {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.webm')) return 'webm';
  if (lower.endsWith('.mov')) return 'mov';
  if (lower.endsWith('.m4v')) return 'm4v';
  return 'mp4';
}

interface LinkHotspot {
  url: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Exports all 20 slides as a pixel-identical 16:9 PowerPoint (.pptx) presentation.
 * - Pre-inlines all hero/voyage & 16 cropped women's/men's costume photos as base64 data URLs
 * - Pre-embeds Cormorant Garamond & Plus Jakarta Sans .woff2 fonts directly into SVG capture
 * - Includes the Asian banderitas & glowing hanging paper lanterns banner on every slide
 * - Overlays exact clickable YouTube video hyperlinks on Slide 07 and Slides 09–16
 * - Embeds any user-loaded local MP4/WebM clips (<=25MB) as playable bonus video slides
 */
export async function exportProposalPptx(
  onProgress?: (current: number, total: number) => void,
  attachedFiles: Record<string, File> = {},
  deck: DeckContent = createDefaultDeckContent()
): Promise<void> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  onProgress?.(1, SLIDES.length);
  const bundle = await loadExportAssetBundle();

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9'; // 10 x 5.625 in
  pptx.author = 'Kick-Off 2027 Committee';
  pptx.title = 'Setting Sail Across Asia: Unity in Diversity — Asian Expo 2027';
  pptx.subject = 'Kick-Off 2027 Theme Proposal';

  const host = document.createElement('div');
  host.className = 'capture-mode';
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.width = `${CAPTURE_WIDTH}px`;
  host.style.height = `${CAPTURE_HEIGHT}px`;
  host.style.overflow = 'hidden';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  document.body.appendChild(host);

  const root = createRoot(host);

  try {
    for (let i = 0; i < SLIDES.length; i++) {
      const meta = SLIDES[i];
      onProgress?.(i + 1, SLIDES.length);

      // Frame the exact 1280x720 slide inside the Asian lacquer hall with the overhead banderita garland
      const slideScale = 0.90;
      const scaledW = Math.round(CAPTURE_WIDTH * slideScale); // 1152
      const scaledH = Math.round(CAPTURE_HEIGHT * slideScale); // 648
      const sideOffset = Math.round((CAPTURE_WIDTH - scaledW) / 2); // 64
      const topOffset = 58; // Leaves crisp room for the glowing banderitas & lantern banner + tassels

      root.render(
        createElement(
          DeckContentProvider,
          { value: deck },
          createElement(
            ExportImageProvider,
            { value: bundle },
            createElement(
              'div',
            {
              style: {
                width: `${CAPTURE_WIDTH}px`,
                height: `${CAPTURE_HEIGHT}px`,
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: '#1A090D',
                backgroundImage:
                  'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(184, 37, 42, 0.28) 0%, transparent 65%), radial-gradient(ellipse 60% 40% at 50% 100%, rgba(18, 78, 66, 0.22) 0%, transparent 60%)',
              },
            },
            // Framed 16:9 Slide Content (scaled down slightly so garland never overlaps text)
            createElement(
              'div',
              {
                style: {
                  position: 'absolute',
                  left: `${sideOffset}px`,
                  top: `${topOffset}px`,
                  width: `${scaledW}px`,
                  height: `${scaledH}px`,
                  overflow: 'hidden',
                  border: '2px solid #D4A23A',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.55)',
                  backgroundColor: '#FDF6E7',
                },
              },
              createElement(
                'div',
                {
                  style: {
                    width: `${CAPTURE_WIDTH}px`,
                    height: `${CAPTURE_HEIGHT}px`,
                    transform: `scale(${slideScale})`,
                    transformOrigin: 'top left',
                    position: 'relative',
                    overflow: 'hidden',
                  },
                },
                createElement(SlideRenderer, {
                  slideNumber: meta.number,
                  // Provide noop onOpenVideo so Intro Clip button renders on Slides 09-16 for clickable hotspot
                  onOpenVideo: () => {},
                })
              )
            ),
            // Crisp overhead Asian banderitas & hanging paper lanterns banner
            bundle.garlandPng
              ? createElement('img', {
                  src: bundle.garlandPng,
                  alt: '',
                  style: {
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    width: `${CAPTURE_WIDTH}px`,
                    height: '64px',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    zIndex: 20,
                  },
                })
              : null
            )
          )
        )
      );

      await nextFrame();
      await waitForImages(host);
      await nextFrame();

      const target = host.firstElementChild as HTMLElement | null;
      if (!target) continue;

      // Measure exact positions of any clickable YouTube video cards / buttons before rasterizing
      const targetRect = target.getBoundingClientRect();
      const linkNodes = Array.from(target.querySelectorAll<HTMLElement>('[data-export-link]'));
      const hotspots: LinkHotspot[] = linkNodes
        .map((el) => {
          const url = el.getAttribute('data-export-link') || '';
          if (!url) return null;
          const r = el.getBoundingClientRect();
          return {
            url,
            x: ((r.left - targetRect.left) / CAPTURE_WIDTH) * 10,
            y: ((r.top - targetRect.top) / CAPTURE_HEIGHT) * 5.625,
            w: (r.width / CAPTURE_WIDTH) * 10,
            h: (r.height / CAPTURE_HEIGHT) * 5.625,
          };
        })
        .filter((h): h is LinkHotspot => h !== null && h.w > 0 && h.h > 0);

      const dataUrl = await toJpeg(target, {
        width: CAPTURE_WIDTH,
        height: CAPTURE_HEIGHT,
        pixelRatio: 1.5, // Crisp 1920x1080 Full HD 16:9
        quality: 0.92,
        backgroundColor: '#1A090D',
        cacheBust: false,
        fontEmbedCSS: bundle.fontEmbedCSS || undefined,
      });

      const slide = pptx.addSlide();
      slide.background = { color: '1A090D' };
      slide.addImage({ data: dataUrl, x: 0, y: 0, w: 10, h: 5.625 });

      // Overlay invisible pixel-exact clickable PowerPoint hyperlinks over video cards & buttons
      for (const h of hotspots) {
        slide.addShape(pptx.ShapeType.rect, {
          x: h.x,
          y: h.y,
          w: h.w,
          h: h.h,
          fill: { color: 'FFFFFF', transparency: 100 },
          line: { color: 'FFFFFF', width: 0, transparency: 100 },
          hyperlink: { url: h.url, tooltip: 'Open Miss Universe reference on YouTube' },
        });
      }

      const notes = deck.slidesMeta[meta.number]?.speakerNotes ?? meta.speakerNotes;
      if (notes) {
        slide.addNotes(notes);
      }

      // If Slide 07 finished and the user loaded local MP4/WebM video clips, embed playable slides
      if (meta.number === 7) {
        for (const reel of deck.introVideos.reels) {
          const file = attachedFiles[reel.id];
          if (!file || file.size > MAX_EMBED_VIDEO_BYTES) continue;
          try {
            const mediaData = await fileToDataUrl(file);
            const vSlide = pptx.addSlide();
            vSlide.background = { color: '1A090D' };
            if (bundle.garlandPng) {
              vSlide.addImage({ data: bundle.garlandPng, x: 0, y: 0, w: 10, h: 0.5 });
            }
            vSlide.addText(`${reel.country} — ${reel.shoutout} (Loaded Video Clip)`, {
              x: 0.65,
              y: 0.5,
              w: 8.7,
              h: 0.36,
              fontSize: 18,
              bold: true,
              color: 'F0C764',
              fontFace: 'Georgia',
            });
            vSlide.addMedia({
              type: 'video',
              data: mediaData,
              extn: detectVideoExtn(file),
              x: 0.9,
              y: 0.98,
              w: 8.2,
              h: 4.3,
            });
          } catch {
            // Skip unreadable media file safely
          }
        }
      }
    }
  } finally {
    root.unmount();
    host.remove();
  }

  await pptx.writeFile({ fileName: 'Kick-Off-2027-Asian-Expo-Proposal.pptx' });
}
