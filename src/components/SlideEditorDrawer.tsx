import { useState, type ReactNode } from 'react';
import { Check, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  createDefaultDeckContent,
  type DeckContent,
} from '../data/deckContent';
import type { BonusGame } from '../data/deckData';

interface SlideEditorDrawerProps {
  slideNumber: number;
  deck: DeckContent;
  onChange: (next: DeckContent) => void;
  onResetAll: () => void;
  onClose: () => void;
}

const INPUT_CLS =
  'w-full bg-[#15090D] border border-[#D4A23A]/40 focus:border-[#F0C764] focus:outline-none px-2.5 py-1.5 text-xs text-[#FDF6E7] placeholder:text-[#9E8B78] transition-colors';

const TEXTAREA_CLS = `${INPUT_CLS} resize-y leading-relaxed min-h-[58px]`;

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-[10.5px] font-medium tracking-[0.04em] text-[#E8C97B]">
        {label}
      </span>
      {children}
    </label>
  );
}

function SectionCard({
  title,
  onRemove,
  children,
}: {
  title: string;
  onRemove?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="bg-[#241016] border border-[#D4A23A]/30 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2 border-b border-[#D4A23A]/20 pb-1.5">
        <span className="text-[11px] font-semibold text-[#F0C764]">{title}</span>
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${title}`}
            className="text-[#E9A69E] hover:text-white p-0.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function SlideEditorDrawer({
  slideNumber,
  deck,
  onChange,
  onResetAll,
  onClose,
}: SlideEditorDrawerProps) {
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const meta = deck.slidesMeta[slideNumber] ?? { shortTitle: '', speakerNotes: '' };

  const updateMeta = (patch: Partial<{ shortTitle: string; speakerNotes: string }>) => {
    onChange({
      ...deck,
      slidesMeta: {
        ...deck.slidesMeta,
        [slideNumber]: { ...meta, ...patch },
      },
    });
  };

  const resetCurrentSlide = () => {
    const def = createDefaultDeckContent();
    const nextSlidesMeta = { ...deck.slidesMeta, [slideNumber]: def.slidesMeta[slideNumber] };

    switch (slideNumber) {
      case 1:
        onChange({ ...deck, cover: def.cover, slidesMeta: nextSlidesMeta });
        break;
      case 2:
        onChange({ ...deck, concept: def.concept, slidesMeta: nextSlidesMeta });
        break;
      case 3:
        onChange({ ...deck, bridge: def.bridge, slidesMeta: nextSlidesMeta });
        break;
      case 4:
        onChange({ ...deck, program: def.program, slidesMeta: nextSlidesMeta });
        break;
      case 5:
        onChange({ ...deck, leadership: def.leadership, slidesMeta: nextSlidesMeta });
        break;
      case 6:
        onChange({ ...deck, paradeFormat: def.paradeFormat, slidesMeta: nextSlidesMeta });
        break;
      case 7:
        onChange({ ...deck, introVideos: def.introVideos, slidesMeta: nextSlidesMeta });
        break;
      case 8:
        onChange({ ...deck, nationsGallery: def.nationsGallery, slidesMeta: nextSlidesMeta });
        break;
      case 17:
        onChange({ ...deck, games: def.games, slidesMeta: nextSlidesMeta });
        break;
      case 18:
        onChange({ ...deck, bonusGames: def.bonusGames, slidesMeta: nextSlidesMeta });
        break;
      case 19:
        onChange({ ...deck, awarding: def.awarding, slidesMeta: nextSlidesMeta });
        break;
      case 20:
        onChange({ ...deck, closing: def.closing, slidesMeta: nextSlidesMeta });
        break;
      default: {
        const defNation = def.nations.find((n) => n.slideNumber === slideNumber);
        if (defNation) {
          onChange({
            ...deck,
            nations: deck.nations.map((n) => (n.slideNumber === slideNumber ? defNation : n)),
            slidesMeta: nextSlidesMeta,
          });
        }
        break;
      }
    }
  };

  const renderSlideFields = () => {
    switch (slideNumber) {
      case 1: {
        const c = deck.cover;
        const set = (p: Partial<typeof c>) => onChange({ ...deck, cover: { ...c, ...p } });
        return (
          <>
            <Field label="Top Left Kicker">
              <input className={INPUT_CLS} value={c.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Top Right Badge">
              <input className={INPUT_CLS} value={c.badge} onChange={(e) => set({ badge: e.target.value })} />
            </Field>
            <Field label="Eyebrow Tagline">
              <input className={INPUT_CLS} value={c.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} />
            </Field>
            <Field label="Main Title">
              <input className={INPUT_CLS} value={c.title} onChange={(e) => set({ title: e.target.value })} />
            </Field>
            <Field label="Subtitle">
              <input className={INPUT_CLS} value={c.subtitle} onChange={(e) => set({ subtitle: e.target.value })} />
            </Field>
            <Field label="Description">
              <textarea className={TEXTAREA_CLS} rows={3} value={c.description} onChange={(e) => set({ description: e.target.value })} />
            </Field>
            <Field label="Bottom Summary Line">
              <input className={INPUT_CLS} value={c.footerMeta} onChange={(e) => set({ footerMeta: e.target.value })} />
            </Field>
            <Field label="Button Label">
              <input className={INPUT_CLS} value={c.ctaLabel} onChange={(e) => set({ ctaLabel: e.target.value })} />
            </Field>
          </>
        );
      }

      case 2: {
        const c = deck.concept;
        const set = (p: Partial<typeof c>) => onChange({ ...deck, concept: { ...c, ...p } });
        return (
          <>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Section Label">
                <input className={INPUT_CLS} value={c.sectionLabel} onChange={(e) => set({ sectionLabel: e.target.value })} />
              </Field>
              <Field label="Right Badge">
                <input className={INPUT_CLS} value={c.badge} onChange={(e) => set({ badge: e.target.value })} />
              </Field>
            </div>
            <Field label="Heading">
              <input className={INPUT_CLS} value={c.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Intro Paragraph">
              <textarea className={TEXTAREA_CLS} rows={4} value={c.body} onChange={(e) => set({ body: e.target.value })} />
            </Field>
            <SectionCard title="Theme Identity Box">
              <Field label="Kicker">
                <input className={INPUT_CLS} value={c.identityKicker} onChange={(e) => set({ identityKicker: e.target.value })} />
              </Field>
              <Field label="Theme Title">
                <textarea className={TEXTAREA_CLS} rows={2} value={c.identityTitle} onChange={(e) => set({ identityTitle: e.target.value })} />
              </Field>
              <Field label="Event Format">
                <input className={INPUT_CLS} value={c.formatValue} onChange={(e) => set({ formatValue: e.target.value })} />
              </Field>
              <Field label="Participating Groups">
                <input className={INPUT_CLS} value={c.groupsValue} onChange={(e) => set({ groupsValue: e.target.value })} />
              </Field>
              <Field label="Festival Palette">
                <input className={INPUT_CLS} value={c.paletteValue} onChange={(e) => set({ paletteValue: e.target.value })} />
              </Field>
            </SectionCard>
            {c.pillars.map((p, idx) => (
              <SectionCard key={idx} title={`Pillar ${p.num}`}>
                <Field label="Title">
                  <input
                    className={INPUT_CLS}
                    value={p.title}
                    onChange={(e) => {
                      const pillars = [...c.pillars];
                      pillars[idx] = { ...p, title: e.target.value };
                      set({ pillars });
                    }}
                  />
                </Field>
                <Field label="Description">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={p.body}
                    onChange={(e) => {
                      const pillars = [...c.pillars];
                      pillars[idx] = { ...p, body: e.target.value };
                      set({ pillars });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
          </>
        );
      }

      case 3: {
        const b = deck.bridge;
        const set = (p: Partial<typeof b>) => onChange({ ...deck, bridge: { ...b, ...p } });
        return (
          <>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Left Tag">
                <input className={INPUT_CLS} value={b.leftTag} onChange={(e) => set({ leftTag: e.target.value })} />
              </Field>
              <Field label="Right Tag">
                <input className={INPUT_CLS} value={b.rightTag} onChange={(e) => set({ rightTag: e.target.value })} />
              </Field>
            </div>
            <Field label="Heading">
              <input className={INPUT_CLS} value={b.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Narrative Paragraph">
              <textarea className={TEXTAREA_CLS} rows={3} value={b.body} onChange={(e) => set({ body: e.target.value })} />
            </Field>
            {b.chapters.map((ch, idx) => (
              <SectionCard key={idx} title={`Chapter ${idx + 1}`}>
                <Field label="Label">
                  <input
                    className={INPUT_CLS}
                    value={ch.tag}
                    onChange={(e) => {
                      const chapters = [...b.chapters];
                      chapters[idx] = { ...ch, tag: e.target.value };
                      set({ chapters });
                    }}
                  />
                </Field>
                <Field label="Title">
                  <input
                    className={INPUT_CLS}
                    value={ch.title}
                    onChange={(e) => {
                      const chapters = [...b.chapters];
                      chapters[idx] = { ...ch, title: e.target.value };
                      set({ chapters });
                    }}
                  />
                </Field>
                <Field label="Body">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={ch.body}
                    onChange={(e) => {
                      const chapters = [...b.chapters];
                      chapters[idx] = { ...ch, body: e.target.value };
                      set({ chapters });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
          </>
        );
      }

      case 4: {
        const p = deck.program;
        const set = (patch: Partial<typeof p>) => onChange({ ...deck, program: { ...p, ...patch } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={p.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={p.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Summary (top right)">
              <input className={INPUT_CLS} value={p.summary} onChange={(e) => set({ summary: e.target.value })} />
            </Field>
            {p.items.map((item, idx) => (
              <SectionCard
                key={idx}
                title={`Slot ${item.slot}`}
                onRemove={
                  p.items.length > 1
                    ? () => {
                        const items = p.items
                          .filter((_, i) => i !== idx)
                          .map((r, i) => ({ ...r, slot: pad2(i + 1) }));
                        set({ items });
                      }
                    : undefined
                }
              >
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <Field label="Segment">
                      <input
                        className={INPUT_CLS}
                        value={item.segment}
                        onChange={(e) => {
                          const items = [...p.items];
                          items[idx] = { ...item, segment: e.target.value };
                          set({ items });
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Duration">
                    <input
                      className={INPUT_CLS}
                      value={item.duration}
                      onChange={(e) => {
                        const items = [...p.items];
                        items[idx] = { ...item, duration: e.target.value };
                        set({ items });
                      }}
                    />
                  </Field>
                </div>
                <Field label="Lead / Speaker">
                  <input
                    className={INPUT_CLS}
                    value={item.lead}
                    onChange={(e) => {
                      const items = [...p.items];
                      items[idx] = { ...item, lead: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="Highlight">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={item.highlight}
                    onChange={(e) => {
                      const items = [...p.items];
                      items[idx] = { ...item, highlight: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <button
              type="button"
              onClick={() =>
                set({
                  items: [
                    ...p.items,
                    {
                      slot: pad2(p.items.length + 1),
                      duration: '15 min',
                      segment: 'New Segment',
                      lead: 'Committee',
                      highlight: 'Describe this segment highlight.',
                    },
                  ],
                })
              }
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium border border-dashed border-[#D4A23A]/60 text-[#F0C764] hover:bg-white/5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Program Segment</span>
            </button>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <Field label="Footer Left">
                <input className={INPUT_CLS} value={p.footerLeft} onChange={(e) => set({ footerLeft: e.target.value })} />
              </Field>
              <Field label="Footer Right">
                <input className={INPUT_CLS} value={p.footerRight} onChange={(e) => set({ footerRight: e.target.value })} />
              </Field>
            </div>
          </>
        );
      }

      case 5: {
        const l = deck.leadership;
        const set = (p: Partial<typeof l>) => onChange({ ...deck, leadership: { ...l, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={l.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={l.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Summary (top right)">
              <input className={INPUT_CLS} value={l.summary} onChange={(e) => set({ summary: e.target.value })} />
            </Field>
            {l.blocks.map((blk, idx) => (
              <SectionCard key={idx} title={`Card 0${idx + 1}`}>
                <Field label="Kicker">
                  <input
                    className={INPUT_CLS}
                    value={blk.kicker}
                    onChange={(e) => {
                      const blocks = [...l.blocks];
                      blocks[idx] = { ...blk, kicker: e.target.value };
                      set({ blocks });
                    }}
                  />
                </Field>
                <Field label="Title">
                  <input
                    className={INPUT_CLS}
                    value={blk.title}
                    onChange={(e) => {
                      const blocks = [...l.blocks];
                      blocks[idx] = { ...blk, title: e.target.value };
                      set({ blocks });
                    }}
                  />
                </Field>
                <Field label="Lead / Speaker">
                  <input
                    className={INPUT_CLS}
                    value={blk.speaker}
                    onChange={(e) => {
                      const blocks = [...l.blocks];
                      blocks[idx] = { ...blk, speaker: e.target.value };
                      set({ blocks });
                    }}
                  />
                </Field>
                <Field label="Bullet Points (one per line)">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={4}
                    value={blk.points.join('\n')}
                    onChange={(e) => {
                      const blocks = [...l.blocks];
                      blocks[idx] = {
                        ...blk,
                        points: e.target.value.split('\n').filter((line) => line.length > 0),
                      };
                      set({ blocks });
                    }}
                  />
                </Field>
                <Field label="Footer Note">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={blk.note}
                    onChange={(e) => {
                      const blocks = [...l.blocks];
                      blocks[idx] = { ...blk, note: e.target.value };
                      set({ blocks });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
          </>
        );
      }

      case 6: {
        const pf = deck.paradeFormat;
        const set = (p: Partial<typeof pf>) => onChange({ ...deck, paradeFormat: { ...pf, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={pf.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={pf.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Top Right Summary">
              <input className={INPUT_CLS} value={pf.summary} onChange={(e) => set({ summary: e.target.value })} />
            </Field>
            <Field label="Diagram Caption">
              <textarea className={TEXTAREA_CLS} rows={2} value={pf.diagramNote} onChange={(e) => set({ diagramNote: e.target.value })} />
            </Field>
            {pf.criteria.map((c, idx) => (
              <SectionCard key={idx} title={`Criterion ${idx + 1}`}>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <Field label="Label">
                      <input
                        className={INPUT_CLS}
                        value={c.label}
                        onChange={(e) => {
                          const criteria = [...pf.criteria];
                          criteria[idx] = { ...c, label: e.target.value };
                          set({ criteria });
                        }}
                      />
                    </Field>
                  </div>
                  <Field label="Weight">
                    <input
                      className={INPUT_CLS}
                      value={c.weight}
                      onChange={(e) => {
                        const criteria = [...pf.criteria];
                        criteria[idx] = { ...c, weight: e.target.value };
                        set({ criteria });
                      }}
                    />
                  </Field>
                </div>
                <Field label="Detail">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={c.detail}
                    onChange={(e) => {
                      const criteria = [...pf.criteria];
                      criteria[idx] = { ...c, detail: e.target.value };
                      set({ criteria });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <SectionCard title="Styling Guide Callout">
              <Field label="Bold Lead-in">
                <input className={INPUT_CLS} value={pf.guideTitle} onChange={(e) => set({ guideTitle: e.target.value })} />
              </Field>
              <Field label="Body">
                <textarea className={TEXTAREA_CLS} rows={2} value={pf.guideText} onChange={(e) => set({ guideText: e.target.value })} />
              </Field>
            </SectionCard>
          </>
        );
      }

      case 7: {
        const iv = deck.introVideos;
        const set = (p: Partial<typeof iv>) => onChange({ ...deck, introVideos: { ...iv, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={iv.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={iv.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Compilation Button Label">
              <input className={INPUT_CLS} value={iv.compilationLabel} onChange={(e) => set({ compilationLabel: e.target.value })} />
            </Field>
            <Field label="Compilation YouTube URL">
              <input className={INPUT_CLS} value={iv.compilationUrl} onChange={(e) => set({ compilationUrl: e.target.value })} />
            </Field>
            {iv.reels.map((r, idx) => (
              <SectionCard key={r.id} title={`${r.country} Intro Card`}>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Country">
                    <input
                      className={INPUT_CLS}
                      value={r.country}
                      onChange={(e) => {
                        const reels = [...iv.reels];
                        reels[idx] = { ...r, country: e.target.value };
                        set({ reels });
                      }}
                    />
                  </Field>
                  <Field label="Shoutout">
                    <input
                      className={INPUT_CLS}
                      value={r.shoutout}
                      onChange={(e) => {
                        const reels = [...iv.reels];
                        reels[idx] = { ...r, shoutout: e.target.value };
                        set({ reels });
                      }}
                    />
                  </Field>
                </div>
                <Field label="Card Label">
                  <input
                    className={INPUT_CLS}
                    value={r.label}
                    onChange={(e) => {
                      const reels = [...iv.reels];
                      reels[idx] = { ...r, label: e.target.value };
                      set({ reels });
                    }}
                  />
                </Field>
                <Field label="Voice Preview Script">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={r.spokenText}
                    onChange={(e) => {
                      const reels = [...iv.reels];
                      reels[idx] = { ...r, spokenText: e.target.value };
                      set({ reels });
                    }}
                  />
                </Field>
                <Field label="Notes">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={r.note}
                    onChange={(e) => {
                      const reels = [...iv.reels];
                      reels[idx] = { ...r, note: e.target.value };
                      set({ reels });
                    }}
                  />
                </Field>
                <Field label="YouTube Link">
                  <input
                    className={INPUT_CLS}
                    value={r.youtubeUrl}
                    onChange={(e) => {
                      const reels = [...iv.reels];
                      reels[idx] = { ...r, youtubeUrl: e.target.value };
                      set({ reels });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
          </>
        );
      }

      case 8: {
        const ng = deck.nationsGallery;
        const set = (p: Partial<typeof ng>) => onChange({ ...deck, nationsGallery: { ...ng, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={ng.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={ng.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Subtitle">
              <input className={INPUT_CLS} value={ng.subtitle} onChange={(e) => set({ subtitle: e.target.value })} />
            </Field>
            <Field label="Footer Left">
              <input className={INPUT_CLS} value={ng.footerLeft} onChange={(e) => set({ footerLeft: e.target.value })} />
            </Field>
            <Field label="Footer Right">
              <input className={INPUT_CLS} value={ng.footerRight} onChange={(e) => set({ footerRight: e.target.value })} />
            </Field>
            <p className="text-[11px] text-[#DECDA9] leading-relaxed">
              Tip: Jump to Slides 09–16 to edit each country’s name, costumes, props, and Miss Universe introduction line.
            </p>
          </>
        );
      }

      case 17: {
        const gm = deck.games;
        const set = (p: Partial<typeof gm>) => onChange({ ...deck, games: { ...gm, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={gm.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={gm.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Summary (top right)">
              <input className={INPUT_CLS} value={gm.summary} onChange={(e) => set({ summary: e.target.value })} />
            </Field>
            {gm.items.map((g, idx) => (
              <SectionCard key={idx} title={`Game ${g.number}`}>
                <Field label="Title">
                  <input
                    className={INPUT_CLS}
                    value={g.title}
                    onChange={(e) => {
                      const items = [...gm.items];
                      items[idx] = { ...g, title: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Countries / Inspiration">
                    <input
                      className={INPUT_CLS}
                      value={g.inspiration}
                      onChange={(e) => {
                        const items = [...gm.items];
                        items[idx] = { ...g, inspiration: e.target.value };
                        set({ items });
                      }}
                    />
                  </Field>
                  <Field label="Duration">
                    <input
                      className={INPUT_CLS}
                      value={g.duration}
                      onChange={(e) => {
                        const items = [...gm.items];
                        items[idx] = { ...g, duration: e.target.value };
                        set({ items });
                      }}
                    />
                  </Field>
                </div>
                <Field label="Format">
                  <input
                    className={INPUT_CLS}
                    value={g.format}
                    onChange={(e) => {
                      const items = [...gm.items];
                      items[idx] = { ...g, format: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="Objective">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={g.objective}
                    onChange={(e) => {
                      const items = [...gm.items];
                      items[idx] = { ...g, objective: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="How to Play">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={g.howToPlay}
                    onChange={(e) => {
                      const items = [...gm.items];
                      items[idx] = { ...g, howToPlay: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <Field label="Footer Left">
              <input className={INPUT_CLS} value={gm.footerLeft} onChange={(e) => set({ footerLeft: e.target.value })} />
            </Field>
            <Field label="Footer Right">
              <input className={INPUT_CLS} value={gm.footerRight} onChange={(e) => set({ footerRight: e.target.value })} />
            </Field>
          </>
        );
      }

      case 18: {
        const bg = deck.bonusGames;
        const set = (p: Partial<typeof bg>) => onChange({ ...deck, bonusGames: { ...bg, ...p } });
        const regions: BonusGame['region'][] = [
          'East Asia',
          'South Asia',
          'Southeast Asia',
          'Central Asia',
        ];
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={bg.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={bg.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Footer Right">
              <input className={INPUT_CLS} value={bg.footerRight} onChange={(e) => set({ footerRight: e.target.value })} />
            </Field>
            {bg.items.map((g, idx) => (
              <SectionCard
                key={idx}
                title={`#${g.number} · ${g.title}`}
                onRemove={
                  bg.items.length > 1
                    ? () => {
                        const items = bg.items
                          .filter((_, i) => i !== idx)
                          .map((item, i) => ({ ...item, number: pad2(i + 1) }));
                        set({ items });
                      }
                    : undefined
                }
              >
                <Field label="Game Title">
                  <input
                    className={INPUT_CLS}
                    value={g.title}
                    onChange={(e) => {
                      const items = [...bg.items];
                      items[idx] = { ...g, title: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Country">
                    <input
                      className={INPUT_CLS}
                      value={g.country}
                      onChange={(e) => {
                        const items = [...bg.items];
                        items[idx] = { ...g, country: e.target.value };
                        set({ items });
                      }}
                    />
                  </Field>
                  <Field label="Region">
                    <select
                      className={INPUT_CLS}
                      value={g.region}
                      onChange={(e) => {
                        const items = [...bg.items];
                        items[idx] = { ...g, region: e.target.value as BonusGame['region'] };
                        set({ items });
                      }}
                    >
                      {regions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Mechanic">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={g.mechanic}
                    onChange={(e) => {
                      const items = [...bg.items];
                      items[idx] = { ...g, mechanic: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <button
              type="button"
              onClick={() =>
                set({
                  items: [
                    ...bg.items,
                    {
                      number: pad2(bg.items.length + 1),
                      title: 'New Asian Game',
                      country: 'Philippines',
                      region: 'Southeast Asia',
                      mechanic: 'Describe how teams play and win this round.',
                    },
                  ],
                })
              }
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium border border-dashed border-[#D4A23A]/60 text-[#F0C764] hover:bg-white/5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Suggested Game</span>
            </button>
          </>
        );
      }

      case 19: {
        const aw = deck.awarding;
        const set = (p: Partial<typeof aw>) => onChange({ ...deck, awarding: { ...aw, ...p } });
        return (
          <>
            <Field label="Kicker">
              <input className={INPUT_CLS} value={aw.kicker} onChange={(e) => set({ kicker: e.target.value })} />
            </Field>
            <Field label="Heading">
              <input className={INPUT_CLS} value={aw.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Presenter Note">
              <input className={INPUT_CLS} value={aw.presenterNote} onChange={(e) => set({ presenterNote: e.target.value })} />
            </Field>
            {aw.items.map((item, idx) => (
              <SectionCard key={idx} title={`Award 0${idx + 1}`}>
                <Field label="Category Title">
                  <input
                    className={INPUT_CLS}
                    value={item.category}
                    onChange={(e) => {
                      const items = [...aw.items];
                      items[idx] = { ...item, category: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="Recipient Type">
                  <input
                    className={INPUT_CLS}
                    value={item.recipientType}
                    onChange={(e) => {
                      const items = [...aw.items];
                      items[idx] = { ...item, recipientType: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="Criteria">
                  <textarea
                    className={TEXTAREA_CLS}
                    rows={2}
                    value={item.criteria}
                    onChange={(e) => {
                      const items = [...aw.items];
                      items[idx] = { ...item, criteria: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
                <Field label="Suggested Recognition / Prize">
                  <input
                    className={INPUT_CLS}
                    value={item.prizeIdea}
                    onChange={(e) => {
                      const items = [...aw.items];
                      items[idx] = { ...item, prizeIdea: e.target.value };
                      set({ items });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <Field label="Footer Left">
              <input className={INPUT_CLS} value={aw.footerLeft} onChange={(e) => set({ footerLeft: e.target.value })} />
            </Field>
            <Field label="Footer Right">
              <input className={INPUT_CLS} value={aw.footerRight} onChange={(e) => set({ footerRight: e.target.value })} />
            </Field>
          </>
        );
      }

      case 20: {
        const cl = deck.closing;
        const set = (p: Partial<typeof cl>) => onChange({ ...deck, closing: { ...cl, ...p } });
        return (
          <>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Left Tag">
                <input className={INPUT_CLS} value={cl.leftTag} onChange={(e) => set({ leftTag: e.target.value })} />
              </Field>
              <Field label="Right Tag">
                <input className={INPUT_CLS} value={cl.rightTag} onChange={(e) => set({ rightTag: e.target.value })} />
              </Field>
            </div>
            <Field label="Heading">
              <input className={INPUT_CLS} value={cl.heading} onChange={(e) => set({ heading: e.target.value })} />
            </Field>
            <Field label="Subtitle">
              <textarea className={TEXTAREA_CLS} rows={2} value={cl.subtitle} onChange={(e) => set({ subtitle: e.target.value })} />
            </Field>
            {cl.steps.map((st, idx) => (
              <SectionCard key={idx} title={`Step ${st.num}`}>
                <Field label="Title">
                  <input
                    className={INPUT_CLS}
                    value={st.title}
                    onChange={(e) => {
                      const steps = [...cl.steps];
                      steps[idx] = { ...st, title: e.target.value };
                      set({ steps });
                    }}
                  />
                </Field>
                <Field label="Detail">
                  <input
                    className={INPUT_CLS}
                    value={st.detail}
                    onChange={(e) => {
                      const steps = [...cl.steps];
                      steps[idx] = { ...st, detail: e.target.value };
                      set({ steps });
                    }}
                  />
                </Field>
              </SectionCard>
            ))}
            <Field label="Sign-off Line">
              <input className={INPUT_CLS} value={cl.signoff} onChange={(e) => set({ signoff: e.target.value })} />
            </Field>
            <Field label="Button Label">
              <input className={INPUT_CLS} value={cl.ctaLabel} onChange={(e) => set({ ctaLabel: e.target.value })} />
            </Field>
          </>
        );
      }

      default: {
        const nationIdx = deck.nations.findIndex((n) => n.slideNumber === slideNumber);
        if (nationIdx === -1) return null;
        const n = deck.nations[nationIdx];
        const setN = (patch: Partial<typeof n>) => {
          const nations = [...deck.nations];
          nations[nationIdx] = { ...n, ...patch };
          onChange({ ...deck, nations });
        };

        return (
          <>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Country Name">
                <input className={INPUT_CLS} value={n.country} onChange={(e) => setN({ country: e.target.value })} />
              </Field>
              <Field label="Order #">
                <input className={INPUT_CLS} value={n.order} onChange={(e) => setN({ order: e.target.value })} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Region">
                <input className={INPUT_CLS} value={n.region} onChange={(e) => setN({ region: e.target.value })} />
              </Field>
              <Field label="Capital">
                <input className={INPUT_CLS} value={n.capital} onChange={(e) => setN({ capital: e.target.value })} />
              </Field>
            </div>
            <Field label="Signature Value">
              <input className={INPUT_CLS} value={n.signatureValue} onChange={(e) => setN({ signatureValue: e.target.value })} />
            </Field>
            <Field label="Silhouette Overview">
              <textarea className={TEXTAREA_CLS} rows={2} value={n.silhouetteNote} onChange={(e) => setN({ silhouetteNote: e.target.value })} />
            </Field>

            <SectionCard title="Women’s Costume">
              <Field label="Costume Name">
                <input className={INPUT_CLS} value={n.costumeName} onChange={(e) => setN({ costumeName: e.target.value })} />
              </Field>
              <Field label="Subtitle">
                <input className={INPUT_CLS} value={n.costumeSubtitle} onChange={(e) => setN({ costumeSubtitle: e.target.value })} />
              </Field>
            </SectionCard>

            <SectionCard title="Men’s Costume">
              <Field label="Costume Name">
                <input className={INPUT_CLS} value={n.maleCostumeName} onChange={(e) => setN({ maleCostumeName: e.target.value })} />
              </Field>
              <Field label="Detail">
                <textarea className={TEXTAREA_CLS} rows={2} value={n.maleDetail} onChange={(e) => setN({ maleDetail: e.target.value })} />
              </Field>
            </SectionCard>

            <Field label="Key Styling Details (one per line)">
              <textarea
                className={TEXTAREA_CLS}
                rows={4}
                value={n.keyElements.join('\n')}
                onChange={(e) =>
                  setN({
                    keyElements: e.target.value.split('\n').filter((line) => line.length > 0),
                  })
                }
              />
            </Field>
            <Field label="Entrance Props">
              <textarea className={TEXTAREA_CLS} rows={2} value={n.entranceProps} onChange={(e) => setN({ entranceProps: e.target.value })} />
            </Field>
            <Field label="Music Mood">
              <textarea className={TEXTAREA_CLS} rows={2} value={n.musicCue} onChange={(e) => setN({ musicCue: e.target.value })} />
            </Field>
            <Field label="Miss Universe Shoutout Script">
              <textarea className={TEXTAREA_CLS} rows={3} value={n.shoutoutLine} onChange={(e) => setN({ shoutoutLine: e.target.value })} />
            </Field>
          </>
        );
      }
    }
  };

  return (
    <aside
      aria-label="Edit slide contents"
      className="w-full sm:w-[340px] lg:w-[360px] shrink-0 h-full bg-[#1C0C11] border-l border-[#D4A23A]/45 flex flex-col z-20"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#2A1219] border-b border-[#D4A23A]/35 shrink-0">
        <div className="min-w-0">
          <p className="text-[10.5px] font-semibold tracking-[0.06em] text-[#F0C764]">
            EDITING SLIDE {pad2(slideNumber)}
          </p>
          <p className="text-xs text-[#E4D3B9] truncate">{meta.shortTitle || `Slide ${slideNumber}`}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close editor panel"
          className="w-8 h-8 flex items-center justify-center text-[#F0C764] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable editor form */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5 space-y-3">
        <div className="flex items-center gap-1.5 text-[10.5px] text-[#B7E0D4] bg-[#124E42]/45 border border-[#124E42] px-2.5 py-1.5">
          <Check className="w-3.5 h-3.5 shrink-0 text-[#F0C764]" />
          <span>Changes update live &amp; auto-save for export.</span>
        </div>

        <SectionCard title="Slide Label & Speaker Notes">
          <Field label="Overview Title">
            <input
              className={INPUT_CLS}
              value={meta.shortTitle}
              onChange={(e) => updateMeta({ shortTitle: e.target.value })}
            />
          </Field>
          <Field label="Speaker Notes">
            <textarea
              className={TEXTAREA_CLS}
              rows={3}
              value={meta.speakerNotes}
              onChange={(e) => updateMeta({ speakerNotes: e.target.value })}
            />
          </Field>
        </SectionCard>

        {renderSlideFields()}
      </div>

      {/* Footer reset controls */}
      <div className="px-4 py-3 bg-[#15090D] border-t border-[#D4A23A]/30 flex items-center justify-between gap-2 shrink-0">
        {confirmResetAll ? (
          <div className="flex items-center justify-between w-full gap-2 text-[11px]">
            <span className="text-[#F5B8B0]">Reset all 20 slides?</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmResetAll(false);
                }}
                className="px-2.5 py-1 bg-[#8E1B1E] text-white font-semibold hover:bg-[#AA2327] cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetAll(false)}
                className="px-2.5 py-1 bg-white/10 text-[#E4D3B9] hover:bg-white/20 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={resetCurrentSlide}
              className="inline-flex items-center gap-1.5 text-[11px] text-[#E8C97B] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Slide</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmResetAll(true)}
              className="text-[11px] text-[#E9A69E] hover:text-white transition-colors cursor-pointer"
            >
              Reset All
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
