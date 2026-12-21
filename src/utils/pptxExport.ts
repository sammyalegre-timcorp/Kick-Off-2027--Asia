import { toJpeg } from 'html-to-image';
import PptxGenJS from 'pptxgenjs';
import { createRoot } from 'react-dom/client';
import { createElement } from 'react';
import { SlideRenderer } from '../components/SlideRenderer';
import { SLIDES } from '../data/deckData';

const CAPTURE_WIDTH = 1280;
const CAPTURE_HEIGHT = 720;

function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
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
          // Safety timeout so export never hangs on a stalled image
          setTimeout(done, 4000);
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode errors for fallback-handled images
        }
      }
    })
  );
}

/**
 * Exports all 19 slides as a pixel-identical 16:9 PowerPoint (.pptx) presentation.
 * Captures the exact live React slide components (1920x1080 Full HD JPEG per slide)
 * preserving Google Fonts, Seigaiha wave patterns, corner fretwork, red hanko seals,
 * dual women's & men's national costumes, SVG stage diagram, and embedded speaker notes.
 */
export async function exportProposalPptx(
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  if ('fonts' in document) {
    await document.fonts.ready;
  }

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

      const isDark =
        meta.number === 1 || meta.number === 3 || meta.number === 7 || meta.number === 20;

      root.render(
        createElement(
          'div',
          {
            className: 'w-[1280px] h-[720px] relative overflow-hidden',
            style: { width: `${CAPTURE_WIDTH}px`, height: `${CAPTURE_HEIGHT}px` },
          },
          createElement(SlideRenderer, { slideNumber: meta.number })
        )
      );

      // Allow React commit + image decode + browser paint before capturing
      await nextFrame();
      await waitForImages(host);
      await nextFrame();

      const target = host.firstElementChild as HTMLElement | null;
      if (!target) continue;

      const dataUrl = await toJpeg(target, {
        width: CAPTURE_WIDTH,
        height: CAPTURE_HEIGHT,
        pixelRatio: 1.5, // Crisp 1920x1080 Full HD 16:9
        quality: 0.92,
        backgroundColor: isDark ? '#1A090D' : '#FDF6E7',
        cacheBust: false,
      });

      const slide = pptx.addSlide();
      slide.background = { color: isDark ? '1A090D' : 'FDF6E7' };
      slide.addImage({
        data: dataUrl,
        x: 0,
        y: 0,
        w: 10,
        h: 5.625,
      });
      if (meta.speakerNotes) {
        slide.addNotes(meta.speakerNotes);
      }
    }
  } finally {
    root.unmount();
    host.remove();
  }

  await pptx.writeFile({ fileName: 'Kick-Off-2027-Asian-Expo-Proposal.pptx' });
}
