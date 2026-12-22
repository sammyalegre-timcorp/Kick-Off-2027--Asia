import { DECK_IMAGES, NATIONS } from '../data/deckData';

export interface ExportAssetBundle {
  heroData: string;
  voyageData: string;
  /** Exact 8:9 cropped base64 data URLs keyed by nation id */
  femaleData: Record<string, string>;
  maleData: Record<string, string>;
  /** Crisp transparent PNG of the Asian banderitas & hanging paper lanterns banner */
  garlandPng: string;
  /** Crisp Seigaiha ocean-wave trim PNG for slide bottom edges */
  waveTrimPng: string;
  /** Inline base64 @font-face CSS so html-to-image renders exact Google Fonts without CORS issues */
  fontEmbedCSS: string;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function cropToDataUrl(
  img: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  outW: number,
  outH: number
): string {
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
  return canvas.toDataURL('image/jpeg', 0.92);
}

/**
 * Draws a crisp high-DPI transparent PNG of the braided gold festival cord,
 * alternating swallowtail Asian silk banderitas, and glowing ribbed paper lanterns.
 */
function generateGarlandPng(width = 1920, height = 96): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.clearRect(0, 0, width, height);

  // Two parabolic golden braided cord swags
  const drawSwag = (yOffset: number, stroke: string, lineWidth: number) => {
    ctx.beginPath();
    ctx.moveTo(0, 6 + yOffset);
    ctx.quadraticCurveTo(width * 0.25, 44 + yOffset, width * 0.5, 10 + yOffset);
    ctx.quadraticCurveTo(width * 0.75, 44 + yOffset, width, 6 + yOffset);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  };
  drawSwag(3, 'rgba(184, 37, 42, 0.75)', 2);
  drawSwag(0, '#D4A23A', 3);

  const pennantPalette = [
    { fill: '#B8252A', accent: '#F0C764' },
    { fill: '#D4A23A', accent: '#7A1418' },
    { fill: '#12594B', accent: '#F0C764' },
    { fill: '#1E3F6B', accent: '#F4D58D' },
    { fill: '#C24D18', accent: '#FDE8B0' },
  ];

  const total = 23;
  const marginX = 36;
  const spanX = width - marginX * 2;

  for (let i = 0; i < total; i++) {
    const t = i / (total - 1);
    const x = marginX + t * spanX;
    const localT = t <= 0.5 ? t * 2 : (t - 0.5) * 2;
    const yCord = 6 + 4 * localT * (1 - localT) * 20;
    const isLantern = i === 0 || i === 5 || i === 11 || i === 17 || i === total - 1;

    ctx.save();
    ctx.translate(x, yCord);
    // Slight organic breeze tilt matching the live animated garland
    const tiltDeg = i % 2 === 0 ? -3.5 : 3.5;
    ctx.rotate((tiltDeg * Math.PI) / 180);

    if (isLantern) {
      const isCrimson = i % 2 === 0;
      const body = isCrimson ? '#C62828' : '#E2AE3B';
      const glow = isCrimson ? 'rgba(255, 112, 67, 0.35)' : 'rgba(255, 224, 130, 0.38)';
      const rib = isCrimson ? 'rgba(122, 20, 24, 0.6)' : 'rgba(154, 111, 28, 0.55)';

      // Soft ambient lantern halo
      const grad = ctx.createRadialGradient(0, 24, 2, 0, 24, 28);
      grad.addColorStop(0, glow);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 24, 28, 0, Math.PI * 2);
      ctx.fill();

      // Cord
      ctx.strokeStyle = '#D4A23A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 8);
      ctx.stroke();

      // Body
      ctx.fillStyle = body;
      ctx.strokeStyle = '#F0C764';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 25, 18, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner vertical bamboo ribs
      ctx.strokeStyle = rib;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 25, 10, 16.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 8.5);
      ctx.lineTo(0, 41.5);
      ctx.stroke();

      // Lacquer caps
      ctx.fillStyle = '#5E1014';
      ctx.strokeStyle = '#D4A23A';
      ctx.lineWidth = 1.2;
      ctx.fillRect(-10, 5, 20, 5);
      ctx.strokeRect(-10, 5, 20, 5);
      ctx.fillRect(-9, 40, 18, 5);
      ctx.strokeRect(-9, 40, 18, 5);

      // Golden tassel
      ctx.strokeStyle = '#F0C764';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 45);
      ctx.lineTo(0, 62);
      ctx.moveTo(-2.5, 49);
      ctx.lineTo(-5, 61);
      ctx.moveTo(2.5, 49);
      ctx.lineTo(5, 61);
      ctx.stroke();
    } else {
      const p = pennantPalette[i % pennantPalette.length];
      ctx.fillStyle = p.fill;
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-15, 0);
      ctx.lineTo(15, 0);
      ctx.lineTo(15, 40);
      ctx.lineTo(0, 29);
      ctx.lineTo(-15, 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Center gold diamond emblem
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 10);
      ctx.lineTo(6.5, 17);
      ctx.lineTo(0, 24);
      ctx.lineTo(-6.5, 17);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(0, 17, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  return canvas.toDataURL('image/png');
}

/**
 * Draws a crisp repeating Seigaiha ocean-wave trim PNG for bottom slide borders.
 */
function generateWaveTrimPng(width = 1920, height = 28): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = 'rgba(212, 162, 58, 0.72)';
  ctx.lineWidth = 1.6;

  const step = 52;
  for (let x = -step; x <= width + step; x += step) {
    for (const r of [26, 18, 10]) {
      ctx.beginPath();
      ctx.arc(x, height + 2, r, Math.PI, 0, false);
      ctx.stroke();
    }
  }
  return canvas.toDataURL('image/png');
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

let cachedFontCss: string | null = null;

/**
 * Fetches Google Fonts stylesheets and converts referenced .woff2 fonts into
 * inline base64 data URLs so html-to-image captures Cormorant Garamond & Plus Jakarta Sans verbatim.
 */
async function loadEmbeddedGoogleFontsCss(): Promise<string> {
  if (cachedFontCss) return cachedFontCss;

  const links = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][href*="fonts.googleapis.com"]')
  );
  if (links.length === 0) {
    return '';
  }

  try {
    const cssParts: string[] = [];
    for (const link of links) {
      const resp = await fetch(link.href);
      if (!resp.ok) continue;
      let css = await resp.text();
      const urls = Array.from(new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g) ?? []));

      await Promise.all(
        urls.map(async (fontUrl) => {
          try {
            const fResp = await fetch(fontUrl);
            if (!fResp.ok) return;
            const buf = await fResp.arrayBuffer();
            const b64 = arrayBufferToBase64(buf);
            const contentType = fResp.headers.get('content-type') || '';
            const mime =
              contentType.includes('woff2') || fontUrl.includes('.woff2')
                ? 'font/woff2'
                : 'font/woff';
            css = css.split(fontUrl).join(`data:${mime};base64,${b64}`);
          } catch {
            // Skip individual font subset on transient failure
          }
        })
      );
      cssParts.push(css);
    }
    const merged = cssParts.join('\n');
    if (merged.trim()) {
      cachedFontCss = merged;
    }
    return merged;
  } catch {
    return '';
  }
}

export async function loadExportAssetBundle(): Promise<ExportAssetBundle> {
  const [
    heroImg,
    voyageImg,
    fCJ,
    fKV,
    fIT,
    fIK,
    mCJ,
    mKV,
    mIT,
    mIK,
    fontEmbedCSS,
  ] = await Promise.all([
    loadImage(DECK_IMAGES.heroExpo),
    loadImage(DECK_IMAGES.voyageBridge),
    loadImage(DECK_IMAGES.chinaJapan),
    loadImage(DECK_IMAGES.koreaVietnam),
    loadImage(DECK_IMAGES.indiaThailand),
    loadImage(DECK_IMAGES.indonesiaKazakhstan),
    loadImage(DECK_IMAGES.maleChinaJapan),
    loadImage(DECK_IMAGES.maleKoreaVietnam),
    loadImage(DECK_IMAGES.maleIndiaThailand),
    loadImage(DECK_IMAGES.maleIndonesiaKazakhstan),
    loadEmbeddedGoogleFontsCss(),
  ]);

  const lookup: Record<string, HTMLImageElement | null> = {
    [DECK_IMAGES.chinaJapan]: fCJ,
    [DECK_IMAGES.koreaVietnam]: fKV,
    [DECK_IMAGES.indiaThailand]: fIT,
    [DECK_IMAGES.indonesiaKazakhstan]: fIK,
    [DECK_IMAGES.maleChinaJapan]: mCJ,
    [DECK_IMAGES.maleKoreaVietnam]: mKV,
    [DECK_IMAGES.maleIndiaThailand]: mIT,
    [DECK_IMAGES.maleIndonesiaKazakhstan]: mIK,
  };

  const femaleData: Record<string, string> = {};
  const maleData: Record<string, string> = {};

  for (const n of NATIONS) {
    const f = lookup[n.imageSrc];
    if (f) {
      const half = f.width / 2;
      femaleData[n.id] = cropToDataUrl(
        f,
        n.cropSide === 'left' ? 0 : half,
        0,
        half,
        f.height,
        640,
        720
      );
    }
    const m = lookup[n.maleImageSrc];
    if (m) {
      const half = m.width / 2;
      maleData[n.id] = cropToDataUrl(
        m,
        n.maleCropSide === 'left' ? 0 : half,
        0,
        half,
        m.height,
        640,
        720
      );
    }
  }

  return {
    heroData: heroImg
      ? cropToDataUrl(heroImg, 0, 0, heroImg.width, heroImg.height, 1600, 900)
      : '',
    voyageData: voyageImg
      ? cropToDataUrl(voyageImg, 0, 0, voyageImg.width, voyageImg.height, 1600, 900)
      : '',
    femaleData,
    maleData,
    garlandPng: generateGarlandPng(1920, 96),
    waveTrimPng: generateWaveTrimPng(1920, 28),
    fontEmbedCSS,
  };
}
