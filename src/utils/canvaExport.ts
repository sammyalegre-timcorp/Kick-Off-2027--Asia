import PptxGenJS from 'pptxgenjs';
import { createDefaultDeckContent, type DeckContent } from '../data/deckContent';
import { loadExportAssetBundle } from './exportAssets';

const COLORS = {
  paper: 'FDF6E7',
  silkWarm: 'F4E7CC',
  ink: '1F1714',
  muted: '665347',
  crimson: '8E1B1E',
  crimsonDeep: '7A1418',
  indigo: '101F33',
  hallDark: '1A090D',
  jade: '124E42',
  gold: 'F0C764',
  goldBorder: 'D4A23A',
  white: 'FFF9EE',
  mist: 'EFE2CC',
};

const MAX_EMBED_VIDEO_BYTES = 25 * 1024 * 1024;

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

/**
 * Generates a Canva-editable 16:9 PPTX built from native editable text boxes,
 * shapes, tables, clickable YouTube hyperlinks, overhead Asian banderitas &
 * lantern banners, Seigaiha wave trims, and all 16 cropped costume portraits.
 */
export async function exportCanvaEditablePptx(
  onProgress?: (current: number, total: number) => void,
  attachedFiles: Record<string, File> = {},
  deck: DeckContent = createDefaultDeckContent()
): Promise<void> {
  onProgress?.(1, 20);
  const bundle = await loadExportAssetBundle();
  const noteFor = (slideNum: number) => deck.slidesMeta[slideNum]?.speakerNotes ?? '';

  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9'; // 10 x 5.625 in
  pptx.author = 'Kick-Off 2027 Committee';
  pptx.title = 'Asian Expo 2027 — Setting Sail Across Asia (Canva-Editable)';
  pptx.subject = 'Kick-Off 2027 Theme Proposal';

  const { heroData, voyageData, femaleData, maleData, garlandPng, waveTrimPng } = bundle;

  // Adds the signature Asian lacquer top banner with swaying banderitas & hanging paper lanterns
  const addFestivalBanners = (s: PptxGenJS.Slide, darkSlide = false) => {
    if (!darkSlide) {
      s.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 10,
        h: 0.42,
        fill: { color: COLORS.hallDark },
      });
    }
    if (garlandPng) {
      s.addImage({ data: garlandPng, x: 0, y: 0, w: 10, h: 0.5 });
    }
    if (waveTrimPng) {
      s.addImage({ data: waveTrimPng, x: 0, y: 5.475, w: 10, h: 0.15 });
    }
  };

  const addHeaderBar = (s: PptxGenJS.Slide, num: string, kicker: string, title: string) => {
    s.background = { color: COLORS.paper };
    addFestivalBanners(s, false);

    s.addShape(pptx.ShapeType.rect, {
      x: 0.6,
      y: 0.56,
      w: 0.38,
      h: 0.38,
      fill: { color: COLORS.crimson },
      line: { color: COLORS.gold, width: 1 },
    });
    s.addText(num, {
      x: 0.6,
      y: 0.56,
      w: 0.38,
      h: 0.38,
      fontSize: 10.5,
      bold: true,
      color: COLORS.white,
      fontFace: 'Georgia',
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    s.addText(kicker, {
      x: 1.1,
      y: 0.53,
      w: 6.4,
      h: 0.18,
      fontSize: 9,
      bold: true,
      color: COLORS.crimson,
      fontFace: 'Calibri',
      margin: 0,
    });
    s.addText(title, {
      x: 1.1,
      y: 0.69,
      w: 8.2,
      h: 0.36,
      fontSize: 20,
      bold: true,
      color: COLORS.ink,
      fontFace: 'Georgia',
      margin: 0,
    });
    s.addShape(pptx.ShapeType.line, {
      x: 0.6,
      y: 1.09,
      w: 8.8,
      h: 0,
      line: { color: COLORS.crimson, width: 1.3 },
    });
  };

  // ── 01. Cover ───────────────────────────────────────────────────────────
  {
    onProgress?.(1, 20);
    const s = pptx.addSlide();
    s.background = { color: COLORS.hallDark };
    if (heroData) {
      s.addImage({ data: heroData, x: 0, y: 0, w: 10, h: 5.625 });
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: '1A090D', transparency: 40 } });
    }
    addFestivalBanners(s, true);
    s.addText(`${deck.cover.kicker.toUpperCase()}  ·  ${deck.cover.badge.toUpperCase()}`, {
      x: 0.7, y: 0.68, w: 8.6, h: 0.24, fontSize: 10, color: COLORS.gold, fontFace: 'Calibri', charSpacing: 1.8,
    });
    s.addShape(pptx.ShapeType.line, { x: 0.7, y: 1.98, w: 0.85, h: 0, line: { color: COLORS.gold, width: 1.8 } });
    s.addText(deck.cover.title, {
      x: 0.7, y: 2.12, w: 8.6, h: 0.9, fontSize: 43, bold: true, color: COLORS.white, fontFace: 'Georgia',
    });
    s.addText(deck.cover.subtitle, {
      x: 0.7, y: 3.02, w: 7, h: 0.45, fontSize: 22, italic: true, color: COLORS.gold, fontFace: 'Georgia',
    });
    s.addText(
      deck.cover.description,
      { x: 0.7, y: 3.58, w: 6.4, h: 0.65, fontSize: 13, color: COLORS.mist, fontFace: 'Calibri', lineSpacingMultiple: 1.28 }
    );
    s.addText(deck.cover.footerMeta, {
      x: 0.7, y: 4.92, w: 8.6, h: 0.28, fontSize: 10, color: 'E8D7B9', fontFace: 'Calibri',
    });
    s.addNotes(noteFor(1));
  }

  // ── 02. Concept Rationale ───────────────────────────────────────────────
  {
    onProgress?.(2, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '01', deck.concept.sectionLabel, deck.concept.heading);
    s.addText(
      deck.concept.body,
      { x: 0.6, y: 1.32, w: 5.1, h: 1.45, fontSize: 12, color: '3B2E27', fontFace: 'Calibri', lineSpacingMultiple: 1.36 }
    );
    s.addShape(pptx.ShapeType.rect, { x: 6.0, y: 1.32, w: 3.4, h: 2.0, fill: { color: COLORS.crimsonDeep }, line: { color: COLORS.gold, width: 1 } });
    s.addText(deck.concept.identityKicker.toUpperCase(), { x: 6.24, y: 1.5, w: 2.9, h: 0.2, fontSize: 8.5, color: COLORS.gold, fontFace: 'Calibri', charSpacing: 1.2 });
    s.addText(deck.concept.identityTitle, { x: 6.24, y: 1.74, w: 2.9, h: 0.85, fontSize: 17, bold: true, color: COLORS.white, fontFace: 'Georgia' });
    s.addText(`${deck.concept.groupsValue}  ·  ${deck.concept.formatValue}\nPalette: ${deck.concept.paletteValue}`, { x: 6.24, y: 2.66, w: 2.9, h: 0.5, fontSize: 9.8, color: COLORS.mist, fontFace: 'Calibri' });

    const pillarColors = [COLORS.crimson, COLORS.jade, COLORS.indigo];
    deck.concept.pillars.forEach((p, idx) => {
      const px = 0.6 + idx * 3.03;
      s.addShape(pptx.ShapeType.rect, { x: px, y: 3.62, w: 2.74, h: 1.58, fill: { color: pillarColors[idx % pillarColors.length] }, line: { color: COLORS.goldBorder, width: 0.8 } });
      s.addText(`${p.num}.`, { x: px + 0.2, y: 3.77, w: 2.34, h: 0.2, fontSize: 10, bold: true, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(p.title, { x: px + 0.2, y: 3.99, w: 2.34, h: 0.34, fontSize: 15.5, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(p.body, { x: px + 0.2, y: 4.38, w: 2.34, h: 0.68, fontSize: 9.8, color: COLORS.mist, fontFace: 'Calibri', lineSpacingMultiple: 1.24 });
    });
    s.addNotes(noteFor(2));
  }

  // ── 03. Laro ng Lahi -> Asia Bridge ─────────────────────────────────────
  {
    onProgress?.(3, 20);
    const s = pptx.addSlide();
    s.background = { color: COLORS.indigo };
    if (voyageData) {
      s.addImage({ data: voyageData, x: 0, y: 0, w: 10, h: 5.625 });
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: '1A090D', transparency: 44 } });
    }
    addFestivalBanners(s, true);
    s.addText(`${deck.bridge.leftTag}  —  ${deck.bridge.rightTag}`, {
      x: 0.7, y: 0.66, w: 8.6, h: 0.24, fontSize: 10, color: COLORS.gold, fontFace: 'Calibri',
    });
    s.addText(deck.bridge.heading, {
      x: 0.7, y: 1.78, w: 6.4, h: 0.9, fontSize: 34, bold: true, color: COLORS.white, fontFace: 'Georgia',
    });
    s.addText(
      deck.bridge.body,
      { x: 0.7, y: 2.74, w: 5.9, h: 0.78, fontSize: 12.5, color: COLORS.mist, fontFace: 'Calibri', lineSpacingMultiple: 1.3 }
    );
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 4.02, w: 10, h: 1.45, fill: { color: '1B0C11', transparency: 25 } });
    deck.bridge.chapters.forEach((c, i) => {
      const cx = 0.7 + i * 3.0;
      s.addText(c.tag, { x: cx, y: 4.18, w: 2.7, h: 0.2, fontSize: 9.5, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(c.title, { x: cx, y: 4.4, w: 2.7, h: 0.34, fontSize: 16, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(c.body, { x: cx, y: 4.78, w: 2.7, h: 0.55, fontSize: 10, color: 'E4D3B9', fontFace: 'Calibri', lineSpacingMultiple: 1.25 });
    });
    s.addNotes(noteFor(3));
  }

  // ── 04. Event Program ───────────────────────────────────────────────────
  {
    onProgress?.(4, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '03', `${deck.program.kicker} · ${deck.program.summary}`, deck.program.heading);
    const rows: PptxGenJS.TableRow[] = [
      [
        { text: '#', options: { bold: true, color: COLORS.white, fill: { color: COLORS.crimson }, fontSize: 9.2 } },
        { text: 'Segment', options: { bold: true, color: COLORS.white, fill: { color: COLORS.crimson }, fontSize: 9.2 } },
        { text: 'Lead', options: { bold: true, color: COLORS.white, fill: { color: COLORS.crimson }, fontSize: 9.2 } },
        { text: 'Highlight', options: { bold: true, color: COLORS.white, fill: { color: COLORS.crimson }, fontSize: 9.2 } },
        { text: 'Time', options: { bold: true, color: COLORS.white, fill: { color: COLORS.crimson }, fontSize: 9.2, align: 'right' } },
      ],
      ...deck.program.items.map((item, i) => [
        { text: item.slot, options: { bold: true, color: COLORS.crimson, fill: { color: i % 2 === 0 ? COLORS.paper : COLORS.silkWarm }, fontSize: 9.2 } },
        { text: item.segment, options: { bold: true, color: COLORS.ink, fill: { color: i % 2 === 0 ? COLORS.paper : COLORS.silkWarm }, fontSize: 9.2 } },
        { text: item.lead, options: { color: COLORS.jade, bold: true, fill: { color: i % 2 === 0 ? COLORS.paper : COLORS.silkWarm }, fontSize: 8.8 } },
        { text: item.highlight, options: { color: '3B2E27', fill: { color: i % 2 === 0 ? COLORS.paper : COLORS.silkWarm }, fontSize: 8.6 } },
        { text: item.duration, options: { color: COLORS.crimson, bold: true, fill: { color: i % 2 === 0 ? COLORS.paper : COLORS.silkWarm }, fontSize: 8.8, align: 'right' as const } },
      ]),
    ];
    s.addTable(rows, {
      x: 0.6, y: 1.28, w: 8.8, colW: [0.42, 2.38, 1.58, 3.67, 0.75], rowH: 0.42,
      fontFace: 'Calibri', valign: 'middle', border: { pt: 0.5, color: 'D6BE96' },
    });
    s.addNotes(noteFor(4));
  }

  // ── 05. Leadership Address & Review Blueprint ───────────────────────────
  {
    onProgress?.(5, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '04', `${deck.leadership.kicker} · ${deck.leadership.summary}`, deck.leadership.heading);
    const cardBgs = [COLORS.crimsonDeep, COLORS.jade, COLORS.indigo];
    deck.leadership.blocks.forEach((c, i) => {
      const cx = 0.6 + i * 3.02;
      s.addShape(pptx.ShapeType.rect, { x: cx, y: 1.38, w: 2.76, h: 3.72, fill: { color: cardBgs[i % cardBgs.length] }, line: { color: COLORS.goldBorder, width: 1 } });
      s.addText(`${c.kicker}   0${i + 1}`, { x: cx + 0.22, y: 1.58, w: 2.32, h: 0.22, fontSize: 9, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(c.title, { x: cx + 0.22, y: 1.88, w: 2.32, h: 0.8, fontSize: 17, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(`Lead: ${c.speaker}`, { x: cx + 0.22, y: 2.72, w: 2.32, h: 0.24, fontSize: 10, bold: true, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(c.points.map((pt) => `◆ ${pt}`).join('\n'), { x: cx + 0.22, y: 3.12, w: 2.32, h: 1.55, fontSize: 10.2, color: COLORS.mist, fontFace: 'Calibri', lineSpacingMultiple: 1.38 });
    });
    s.addNotes(noteFor(5));
  }

  // ── 06. Miss Universe Parade Format ─────────────────────────────────────
  {
    onProgress?.(6, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '05', deck.paradeFormat.kicker, deck.paradeFormat.heading);
    s.addShape(pptx.ShapeType.rect, { x: 0.6, y: 1.34, w: 4.6, h: 3.82, fill: { color: '1E0E13' }, line: { color: COLORS.goldBorder, width: 1.2 } });
    s.addText('STAGE WALK & SHOUTOUT FLOW', { x: 0.88, y: 1.58, w: 4.0, h: 0.24, fontSize: 10, color: COLORS.gold, fontFace: 'Calibri', charSpacing: 1.4 });
    s.addText(
      '01. Lantern Arch Reveal\nWalk forward to stage midpoint\n\n02. Cultural Pose & Prop Cue\nHold 3 seconds for photography\n\n03. Microphone Mark — Shoutout\n“From [hook]... Team [Name], [COUNTRY]!”\n\n04. Crescent Tableau Formation\nAll 8 groups unite onstage before games',
      { x: 0.88, y: 1.96, w: 4.0, h: 2.8, fontSize: 11.2, color: COLORS.white, fontFace: 'Calibri', lineSpacingMultiple: 1.28 }
    );
    s.addText('Parade Scoring Weights', { x: 5.55, y: 1.34, w: 3.85, h: 0.3, fontSize: 13, bold: true, color: COLORS.crimson, fontFace: 'Georgia' });
    deck.paradeFormat.criteria.forEach((c, i) => {
      const cy = 1.78 + i * 0.72;
      s.addShape(pptx.ShapeType.line, { x: 5.55, y: cy, w: 3.85, h: 0, line: { color: 'D6BE96', width: 0.75 } });
      s.addText(c.label, { x: 5.55, y: cy + 0.08, w: 3.1, h: 0.24, fontSize: 11, bold: true, color: COLORS.ink, fontFace: 'Calibri' });
      s.addText(c.weight, { x: 8.7, y: cy + 0.08, w: 0.7, h: 0.24, fontSize: 11, bold: true, color: COLORS.crimson, fontFace: 'Calibri', align: 'right' });
      s.addText(c.detail, { x: 5.55, y: cy + 0.32, w: 3.85, h: 0.34, fontSize: 9.2, color: COLORS.muted, fontFace: 'Calibri' });
    });
    s.addShape(pptx.ShapeType.rect, { x: 5.55, y: 4.66, w: 3.85, h: 0.5, fill: { color: COLORS.jade } });
    s.addText(`${deck.paradeFormat.guideTitle}${deck.paradeFormat.guideText}`, {
      x: 5.72, y: 4.71, w: 3.5, h: 0.4, fontSize: 9.0, color: COLORS.white, fontFace: 'Calibri', valign: 'middle',
    });
    s.addNotes(noteFor(6));
  }

  // ── 07. Miss Universe Intro Video Reel (with photos + clickable YouTube links!) ──
  {
    onProgress?.(7, 20);
    const s = pptx.addSlide();
    s.background = { color: '150A0E' };
    addFestivalBanners(s, true);
    s.addText(deck.introVideos.kicker, {
      x: 0.6, y: 0.52, w: 6.4, h: 0.2, fontSize: 9.2, color: COLORS.gold, fontFace: 'Calibri',
    });
    s.addText(deck.introVideos.heading, {
      x: 0.6, y: 0.72, w: 6.2, h: 0.38, fontSize: 22, bold: true, color: COLORS.white, fontFace: 'Georgia',
    });
    s.addShape(pptx.ShapeType.rect, { x: 7.25, y: 0.64, w: 2.15, h: 0.38, fill: { color: COLORS.gold } });
    s.addText(`${deck.introVideos.compilationLabel} ↗`, {
      x: 7.25, y: 0.64, w: 2.15, h: 0.38, fontSize: 9.2, bold: true, color: COLORS.hallDark, fontFace: 'Calibri',
      align: 'center', valign: 'middle', hyperlink: { url: deck.introVideos.compilationUrl },
    });
    s.addShape(pptx.ShapeType.line, { x: 0.6, y: 1.15, w: 8.8, h: 0, line: { color: COLORS.goldBorder, width: 1 } });

    deck.introVideos.reels.forEach((v, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 0.6 + col * 3.01;
      const y = 1.3 + row * 1.34;
      const pic = v.id === 'philippines' ? voyageData : femaleData[v.id];

      s.addShape(pptx.ShapeType.rect, {
        x, y, w: 2.78, h: 1.16,
        fill: { color: idx === 0 ? COLORS.crimsonDeep : '241016' },
        line: { color: COLORS.gold, width: idx === 0 ? 1.4 : 0.85 },
      });
      if (pic) {
        s.addImage({
          data: pic,
          x: x + 0.04,
          y: y + 0.04,
          w: v.id === 'philippines' ? 1.1 : 0.96,
          h: 1.08,
        });
      }
      const tx = x + (v.id === 'philippines' ? 1.24 : 1.1);
      const tw = v.id === 'philippines' ? 1.44 : 1.58;
      s.addText(v.country, { x: tx, y: y + 0.14, w: tw, h: 0.18, fontSize: 8.8, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(v.shoutout, { x: tx, y: y + 0.34, w: tw, h: 0.3, fontSize: 12.5, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(v.label, { x: tx, y: y + 0.64, w: tw, h: 0.22, fontSize: 7.4, color: COLORS.mist, fontFace: 'Calibri' });
      s.addText('Watch Video ↗', {
        x: tx, y: y + 0.88, w: tw, h: 0.2, fontSize: 8, bold: true, color: COLORS.gold, fontFace: 'Calibri',
        hyperlink: { url: v.youtubeUrl },
      });
    });
    s.addNotes(noteFor(7));

    // Embed any user-loaded local MP4/WebM video clips as playable slides
    for (const reel of deck.introVideos.reels) {
      const file = attachedFiles[reel.id];
      if (!file || file.size > MAX_EMBED_VIDEO_BYTES) continue;
      try {
        const mediaData = await fileToDataUrl(file);
        const vSlide = pptx.addSlide();
        vSlide.background = { color: COLORS.hallDark };
        addFestivalBanners(vSlide, true);
        vSlide.addText(`${reel.country} — ${reel.shoutout} (Loaded Video Clip)`, {
          x: 0.65, y: 0.52, w: 8.7, h: 0.36, fontSize: 18, bold: true, color: COLORS.gold, fontFace: 'Georgia',
        });
        vSlide.addMedia({
          type: 'video',
          data: mediaData,
          extn: detectVideoExtn(file),
          x: 0.9, y: 1.0, w: 8.2, h: 4.25,
        });
      } catch {
        // Skip unreadable video safely
      }
    }
  }

  // ── 08. 8 Nations Overview (16 Costumes) ────────────────────────────────
  {
    onProgress?.(8, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '06', deck.nationsGallery.kicker, deck.nationsGallery.heading);
    deck.nations.forEach((n, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const x = 0.6 + col * 2.25;
      const y = 1.28 + row * 2.06;
      const f = femaleData[n.id];
      const m = maleData[n.id];
      s.addShape(pptx.ShapeType.rect, { x: x - 0.03, y: y - 0.03, w: 2.06, h: 1.18, fill: { color: COLORS.crimsonDeep }, line: { color: COLORS.goldBorder, width: 0.85 } });
      if (f) s.addImage({ data: f, x, y, w: 0.99, h: 1.12 });
      if (m) s.addImage({ data: m, x: x + 1.01, y, w: 0.99, h: 1.12 });
      s.addText(`${n.order}  ${n.country}`, { x, y: y + 1.2, w: 2.0, h: 0.24, fontSize: 11.2, bold: true, color: COLORS.ink, fontFace: 'Georgia' });
      s.addText(`${n.costumeName}\n${n.maleCostumeName}`, { x, y: y + 1.44, w: 2.0, h: 0.36, fontSize: 7.8, color: COLORS.muted, fontFace: 'Calibri', lineSpacingMultiple: 1.15 });
    });
    s.addNotes(noteFor(8));
  }

  // ── 09–16. Individual Nation Spotlights (Women & Men) ───────────────────
  deck.nations.forEach((n, i) => {
    onProgress?.(9 + i, 20);
    const s = pptx.addSlide();
    s.background = { color: COLORS.paper };
    addFestivalBanners(s, false);

    s.addText('Women’s & Men’s National Attire', {
      x: 0.6, y: 0.56, w: 4.5, h: 0.22, fontSize: 9.2, bold: true, color: COLORS.muted, fontFace: 'Calibri',
    });

    const f = femaleData[n.id];
    const m = maleData[n.id];
    s.addShape(pptx.ShapeType.rect, { x: 0.6, y: 0.84, w: 2.18, h: 2.46, fill: { color: COLORS.crimsonDeep }, line: { color: COLORS.goldBorder, width: 1.1 } });
    if (f) s.addImage({ data: f, x: 0.65, y: 0.89, w: 2.08, h: 2.36 });
    s.addText(`Women · ${n.costumeName}`, { x: 0.6, y: 3.36, w: 2.18, h: 0.22, fontSize: 8.5, bold: true, color: COLORS.ink, fontFace: 'Calibri' });
    s.addText(n.costumeSubtitle, { x: 0.6, y: 3.56, w: 2.18, h: 0.42, fontSize: 8, italic: true, color: COLORS.muted, fontFace: 'Georgia' });

    s.addShape(pptx.ShapeType.rect, { x: 2.9, y: 0.84, w: 2.18, h: 2.46, fill: { color: COLORS.indigo }, line: { color: COLORS.goldBorder, width: 1.1 } });
    if (m) s.addImage({ data: m, x: 2.95, y: 0.89, w: 2.08, h: 2.36 });
    s.addText(`Men · ${n.maleCostumeName}`, { x: 2.9, y: 3.36, w: 2.18, h: 0.22, fontSize: 8.5, bold: true, color: COLORS.ink, fontFace: 'Calibri' });
    s.addText(n.maleDetail, { x: 2.9, y: 3.56, w: 2.18, h: 0.48, fontSize: 8, italic: true, color: COLORS.muted, fontFace: 'Georgia' });

    const rx = 5.38;
    const rw = 4.02;
    s.addShape(pptx.ShapeType.rect, { x: rx, y: 0.56, w: 0.36, h: 0.36, fill: { color: COLORS.crimson }, line: { color: COLORS.gold, width: 0.8 } });
    s.addText(n.order, { x: rx, y: 0.56, w: 0.36, h: 0.36, fontSize: 10, bold: true, color: COLORS.white, fontFace: 'Georgia', align: 'center', valign: 'middle', margin: 0 });
    s.addText(`${n.region}  ·  ${n.capital}`, { x: rx + 0.46, y: 0.62, w: 3.5, h: 0.24, fontSize: 9.8, color: COLORS.muted, fontFace: 'Calibri' });
    s.addShape(pptx.ShapeType.line, { x: rx, y: 0.98, w: rw, h: 0, line: { color: COLORS.goldBorder, width: 1 } });

    s.addText(n.country, { x: rx, y: 1.08, w: rw, h: 0.58, fontSize: 33, bold: true, color: COLORS.ink, fontFace: 'Georgia' });
    s.addText(n.signatureValue, { x: rx, y: 1.66, w: rw, h: 0.22, fontSize: 10.8, bold: true, color: COLORS.crimson, fontFace: 'Calibri' });
    s.addText(n.silhouetteNote, { x: rx, y: 1.94, w: rw, h: 0.58, fontSize: 10.2, color: '3B2E27', fontFace: 'Calibri', lineSpacingMultiple: 1.24 });

    s.addText('Key Styling Details (Pair & Team)', { x: rx, y: 2.58, w: rw, h: 0.2, fontSize: 9, bold: true, color: COLORS.crimson, fontFace: 'Calibri' });
    s.addText(
      [...n.keyElements, `Men’s Accent: ${n.maleDetail}`].map((el) => `◆  ${el}`).join('\n'),
      { x: rx, y: 2.8, w: rw, h: 0.92, fontSize: 8.6, color: '2F241E', fontFace: 'Calibri', lineSpacingMultiple: 1.26 }
    );
    s.addText(`Props: ${n.entranceProps}\nMusic: ${n.musicCue}`, {
      x: rx, y: 3.76, w: rw, h: 0.54, fontSize: 8.4, color: COLORS.muted, fontFace: 'Calibri', lineSpacingMultiple: 1.26,
    });

    const videoUrl = deck.introVideos.reels.find((v) => v.id === n.id)?.youtubeUrl;
    s.addShape(pptx.ShapeType.rect, { x: rx, y: 4.38, w: rw, h: 0.9, fill: { color: COLORS.crimsonDeep }, line: { color: COLORS.gold, width: 1 } });
    s.addText('Miss Universe–Style Introduction Script', { x: rx + 0.16, y: 4.46, w: 2.8, h: 0.18, fontSize: 8, color: COLORS.gold, fontFace: 'Calibri' });
    if (videoUrl) {
      s.addText('Intro Clip ↗', {
        x: rx + rw - 1.05, y: 4.44, w: 0.9, h: 0.2, fontSize: 8, bold: true, color: COLORS.gold, fontFace: 'Calibri',
        align: 'right', hyperlink: { url: videoUrl },
      });
    }
    s.addText(n.shoutoutLine, { x: rx + 0.16, y: 4.66, w: rw - 0.32, h: 0.54, fontSize: 10.2, italic: true, color: COLORS.white, fontFace: 'Georgia' });

    s.addNotes(noteFor(n.slideNumber));
  });

  // ── 17. Ports of Asia Themed Games ──────────────────────────────────────
  {
    onProgress?.(17, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '07', `${deck.games.kicker} · ${deck.games.summary}`, deck.games.heading);
    const bgs = [COLORS.crimson, COLORS.indigo, COLORS.jade, '7A4B12'];
    deck.games.items.forEach((g, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 0.6 + col * 4.55;
      const y = 1.36 + row * 1.98;
      s.addShape(pptx.ShapeType.rect, { x, y, w: 4.25, h: 1.74, fill: { color: bgs[idx % bgs.length] }, line: { color: COLORS.goldBorder, width: 0.85 } });
      s.addText(`${g.number}.  ${g.inspiration}   ·   ${g.duration}`, { x: x + 0.22, y: y + 0.16, w: 3.8, h: 0.2, fontSize: 9, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(g.title, { x: x + 0.22, y: y + 0.38, w: 3.8, h: 0.36, fontSize: 17, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(g.objective, { x: x + 0.22, y: y + 0.76, w: 3.8, h: 0.36, fontSize: 9.5, bold: true, color: 'FFF4DE', fontFace: 'Calibri' });
      s.addText(g.howToPlay, { x: x + 0.22, y: y + 1.12, w: 3.8, h: 0.48, fontSize: 8.6, color: COLORS.mist, fontFace: 'Calibri', lineSpacingMultiple: 1.2 });
    });
    s.addNotes(noteFor(17));
  }

  // ── 18. 20 Suggested Asian Games & Mechanics ────────────────────────────
  {
    onProgress?.(18, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '08', deck.bonusGames.kicker, deck.bonusGames.heading);
    const mid = Math.ceil(deck.bonusGames.items.length / 2);
    deck.bonusGames.items.forEach((g, idx) => {
      const col = idx < mid ? 0 : 1;
      const row = col === 0 ? idx : idx - mid;
      const x = 0.6 + col * 4.55;
      const y = 1.22 + row * 0.415;
      s.addText(
        [
          { text: `${g.number}. `, options: { bold: true, color: COLORS.crimson, fontSize: 8.4 } },
          { text: `${g.title} `, options: { bold: true, color: COLORS.ink, fontSize: 8.6 } },
          { text: `(${g.country})`, options: { color: COLORS.jade, bold: true, fontSize: 7.6 } },
        ],
        { x, y, w: 4.25, h: 0.16, fontFace: 'Calibri', margin: 0 }
      );
      s.addText(g.mechanic, {
        x: x + 0.22, y: y + 0.15, w: 4.03, h: 0.22, fontSize: 7.2, color: COLORS.muted, fontFace: 'Calibri', margin: 0, lineSpacingMultiple: 1.04,
      });
      if ((col === 0 && row < mid - 1) || (col === 1 && row < deck.bonusGames.items.length - mid - 1)) {
        s.addShape(pptx.ShapeType.line, { x, y: y + 0.38, w: 4.25, h: 0, line: { color: 'E3D3B7', width: 0.5 } });
      }
    });
    s.addNotes(noteFor(18));
  }

  // ── 19. Awarding ────────────────────────────────────────────────────────
  {
    onProgress?.(19, 20);
    const s = pptx.addSlide();
    addHeaderBar(s, '09', deck.awarding.kicker, deck.awarding.heading);
    const bgs = [COLORS.crimsonDeep, COLORS.jade, COLORS.indigo, COLORS.silkWarm];
    deck.awarding.items.forEach((a, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 0.6 + col * 4.55;
      const y = 1.36 + row * 1.98;
      const lightText = idx !== 3;
      s.addShape(pptx.ShapeType.rect, { x, y, w: 4.25, h: 1.74, fill: { color: bgs[idx % bgs.length] }, line: { color: lightText ? COLORS.gold : COLORS.crimson, width: 1 } });
      s.addText(a.recipientType, { x: x + 0.24, y: y + 0.18, w: 3.77, h: 0.2, fontSize: 9, color: lightText ? COLORS.gold : COLORS.crimson, fontFace: 'Calibri' });
      s.addText(a.category, { x: x + 0.24, y: y + 0.4, w: 3.77, h: 0.38, fontSize: 19, bold: true, color: lightText ? COLORS.white : COLORS.ink, fontFace: 'Georgia' });
      s.addText(a.criteria, { x: x + 0.24, y: y + 0.84, w: 3.77, h: 0.42, fontSize: 10, color: lightText ? COLORS.mist : '3B2E27', fontFace: 'Calibri' });
      s.addText(`Recognition: ${a.prizeIdea}`, { x: x + 0.24, y: y + 1.32, w: 3.77, h: 0.28, fontSize: 8.8, color: lightText ? COLORS.gold : COLORS.muted, fontFace: 'Calibri' });
    });
    s.addNotes(noteFor(19));
  }

  // ── 20. Closing ─────────────────────────────────────────────────────────
  {
    onProgress?.(20, 20);
    const s = pptx.addSlide();
    s.background = { color: COLORS.hallDark };
    if (heroData) {
      s.addImage({ data: heroData, x: 0, y: 0, w: 10, h: 5.625 });
      s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: '1A090D', transparency: 24 } });
    }
    addFestivalBanners(s, true);
    s.addText(`${deck.closing.leftTag}  ·  ${deck.closing.rightTag}`, { x: 0.7, y: 0.65, w: 7.5, h: 0.25, fontSize: 10, color: COLORS.gold, fontFace: 'Calibri' });
    s.addShape(pptx.ShapeType.line, { x: 0.7, y: 1.55, w: 0.8, h: 0, line: { color: COLORS.gold, width: 1.6 } });
    s.addText(deck.closing.heading, { x: 0.7, y: 1.72, w: 8.6, h: 0.8, fontSize: 36, bold: true, color: COLORS.white, fontFace: 'Georgia' });
    s.addText(deck.closing.subtitle, { x: 0.7, y: 2.55, w: 7.5, h: 0.45, fontSize: 17, italic: true, color: COLORS.gold, fontFace: 'Georgia' });

    deck.closing.steps.forEach((st, i) => {
      const sx = 0.7 + i * 2.2;
      s.addText(`${st.num}.`, { x: sx, y: 3.72, w: 1.95, h: 0.2, fontSize: 10, color: COLORS.gold, fontFace: 'Calibri' });
      s.addText(st.title, { x: sx, y: 3.96, w: 1.95, h: 0.3, fontSize: 14, bold: true, color: COLORS.white, fontFace: 'Georgia' });
      s.addText(st.detail, { x: sx, y: 4.28, w: 1.95, h: 0.45, fontSize: 9.5, color: 'E4D3B9', fontFace: 'Calibri' });
    });
    s.addNotes(noteFor(20));
  }

  await pptx.writeFile({ fileName: 'Asian-Expo-2027-Canva-Editable.pptx' });
}
