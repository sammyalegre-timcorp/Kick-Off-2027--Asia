import { useState } from 'react';
import {
  AWARD_CATEGORIES,
  BONUS_GAMES,
  DECK_IMAGES,
  JUDGING_CRITERIA,
  PROGRAM_FLOW,
  THEMED_GAMES,
} from '../../data/deckData';
import { CornerFretwork, FloatingPetals, HankoSeal } from '../AsianFestivalDecor';
import { useExportImages } from '../ExportImageContext';

function SafeBackdrop({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const exportAssets = useExportImages();

  let resolvedSrc = src;
  if (exportAssets) {
    if (src === DECK_IMAGES.heroExpo && exportAssets.heroData) {
      resolvedSrc = exportAssets.heroData;
    } else if (src === DECK_IMAGES.voyageBridge && exportAssets.voyageData) {
      resolvedSrc = exportAssets.voyageData;
    }
  }

  if (failed && resolvedSrc === src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#3A0E14] via-[#1C1728] to-[#0E1C2E] ${className}`}
        aria-label={alt}
      />
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

/* ── SLIDE 01: COVER ──────────────────────────────────────────────────────── */
export function SlideCover({ onJump }: { onJump: (slide: number) => void }) {
  return (
    <div className="relative w-full h-full bg-[#1C0B0F] text-[#FDF6E7] overflow-hidden">
      <SafeBackdrop
        src={DECK_IMAGES.heroExpo}
        alt="Grand timber-ribbed Asian Expo pavilion illuminated with amber lanterns at twilight"
        className="object-center scale-[1.01]"
      />
      {/* Warm lacquer crimson & midnight indigo measured scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A090D]/92 via-[#2B1014]/52 to-[#101F33]/40" />
      <FloatingPetals count={12} />
      <CornerFretwork tone="gold" />

      <div className="relative z-10 w-full h-full flex flex-col justify-between p-10 lg:p-14">
        <div className="flex items-center justify-between text-xs tracking-[0.18em] text-[#F0C764]">
          <span>Kick-Off 2027 · Theme Proposal</span>
          <span className="tabular-nums">Asian Expo Edition</span>
        </div>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-[2px] bg-[#F0C764]" />
            <span className="text-xs tracking-[0.2em] text-[#F4D58D]">
              From Laro ng Lahi to All of Asia
            </span>
          </div>
          <h1 className="font-display text-[clamp(2.6rem,4.9vw,4.5rem)] leading-[1.02] font-semibold text-[#FFF9EE] text-balance tracking-[-0.01em]">
            Setting Sail Across Asia
          </h1>
          <p className="font-display italic text-[clamp(1.3rem,2.2vw,1.95rem)] text-[#F0C764] mt-3">
            Unity in Diversity
          </p>
          <p className="text-sm lg:text-[15px] leading-relaxed text-[#EFE2CC] mt-5 max-w-xl tracking-[0.01em]">
            A vibrant cultural exhibition expanding last year’s{' '}
            <span className="text-[#FFF9EE] font-semibold">Laro ng Lahi</span> celebration from our
            Philippine roots into a grand voyage across eight Asian nations.
          </p>
        </div>

        <div className="flex items-end justify-between border-t border-[#F0C764]/35 pt-4 gap-6">
          <div className="text-xs text-[#E8D7B9] flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>2025 Address by Pres. Sunver</span>
            <span aria-hidden="true">·</span>
            <span>2026 Review &amp; 2027 Outlook</span>
            <span aria-hidden="true">·</span>
            <span>8 National Delegations</span>
          </div>
          <button
            type="button"
            onClick={() => onJump(2)}
            className="text-xs font-semibold tracking-[0.08em] text-[#1A090D] bg-[#F0C764] hover:bg-[#FAD986] px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Begin Presentation →
          </button>
        </div>
      </div>

      {/* Subtle gold wave trim along bottom edge */}
      <div className="absolute inset-x-0 bottom-0 h-3 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 02: CONCEPT & RATIONALE ────────────────────────────────────────── */
export function SlideConcept() {
  const pillars = [
    {
      num: '01',
      title: 'Cultural Discovery',
      body: 'Each group steps into an Asian nation—researching silk craft, attire, music, and greetings for an unforgettable festival entrance.',
      tone: 'bg-[#8E1B1E] text-[#FDF6E7]',
      subTone: 'text-[#F6DCAC]',
      bodyTone: 'text-[#F2E3DB]',
    },
    {
      num: '02',
      title: 'Executive Alignment',
      body: 'A focused opening half anchors the event in gratitude for 2025 achievements, honest 2026 reflection, and shared 2027 direction.',
      tone: 'bg-[#124E42] text-[#FDF6E7]',
      subTone: 'text-[#F0C764]',
      bodyTone: 'text-[#DCEBE7]',
    },
    {
      num: '03',
      title: 'Playful Solidarity',
      body: 'Team-based challenges carry the familiar warmth of Laro ng Lahi across regional trade routes, rewarding teamwork and joy.',
      tone: 'bg-[#101F33] text-[#FDF6E7]',
      subTone: 'text-[#F0C764]',
      bodyTone: 'text-[#DCE4EE]',
    },
  ];

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-12 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div>
        <div className="flex items-center justify-between text-xs text-[#665347] pb-3.5 border-b border-[#8E1B1E]/25">
          <div className="flex items-center gap-2.5">
            <HankoSeal label="01" />
            <span className="font-medium text-[#8E1B1E]">Concept Rationale</span>
          </div>
          <span className="text-[#9A6F1C] font-medium">Asian Expo 2027</span>
        </div>

        <div className="grid grid-cols-12 gap-9 mt-7 items-start">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] font-semibold text-balance text-[#1F1714]">
              Why an Asian Expo for Kick-Off 2027?
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#3B2E27] mt-4 max-w-[60ch] first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#8E1B1E]">
              An annual kick-off sets the emotional compass for the entire year ahead. By framing
              2027 as a vibrant maritime festival, we replace ordinary town-hall seating with silk
              lanterns, music, pride, and collective ambition—celebrating every team’s identity while
              sailing forward on one shared vessel.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 bg-[#7A1418] text-[#FDF6E7] p-6 border border-[#D4A23A]">
            <p className="text-[11px] tracking-[0.14em] text-[#F0C764]">Proposed Theme Identity</p>
            <p className="font-display text-2xl lg:text-[26px] leading-tight font-semibold mt-2.5">
              “Setting Sail Across Asia: Unity in Diversity”
            </p>
            <div className="mt-4 pt-3.5 border-t border-[#F0C764]/35 space-y-2 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#E9D1C7]">Event Format</span>
                <span className="font-medium text-right text-[#FFF9EE]">Town Hall + Cultural Expo</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#E9D1C7]">Participating Groups</span>
                <span className="font-medium tabular-nums text-[#F0C764]">8 Delegations</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#E9D1C7]">Festival Palette</span>
                <span className="font-medium text-right text-[#FFF9EE]">Crimson, Gold, Jade &amp; Indigo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 relative z-10">
        {pillars.map((p) => (
          <div key={p.num} className={`${p.tone} p-5 border border-[#D4A23A]/45`}>
            <span className={`text-xs font-semibold tabular-nums ${p.subTone}`}>{p.num}.</span>
            <h3 className="font-display text-2xl font-semibold mt-1">{p.title}</h3>
            <p className={`text-[12.5px] leading-relaxed mt-1.5 ${p.bodyTone}`}>{p.body}</p>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 03: LARO NG LAHI -> ASIA BRIDGE ────────────────────────────────── */
export function SlideVoyageBridge() {
  return (
    <div className="relative w-full h-full bg-[#101F33] text-[#FDF6E7] overflow-hidden flex flex-col justify-between">
      <SafeBackdrop
        src={DECK_IMAGES.voyageBridge}
        alt="Traditional wooden Philippine balangay sail boat gliding toward illuminated Asian harbor lanterns at dusk"
        className="absolute inset-0 object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A090D]/92 via-[#101F33]/46 to-[#1A090D]/62" />
      <FloatingPetals count={9} />
      <CornerFretwork tone="gold" />

      <div className="relative z-10 flex items-center justify-between text-xs text-[#F0C764] px-10 lg:px-14 pt-9">
        <span>02 · The Narrative Thread</span>
        <span>From Local Roots to Continental Horizon</span>
      </div>

      <div className="relative z-10 px-10 lg:px-14 max-w-2xl -mt-3">
        <h2 className="font-display text-[clamp(2.15rem,3.7vw,3.4rem)] leading-[1.05] font-semibold text-[#FFF9EE] text-balance">
          From Laro ng Lahi to All of Asia
        </h2>
        <p className="text-sm lg:text-[15px] leading-relaxed text-[#EFE2CC] mt-3.5 max-w-xl">
          When we celebrated <span className="font-semibold text-[#F0C764]">Laro ng Lahi</span>,
          swaying banderitas and Filipino spirit filled the room. In 2027, that same festival energy
          sets sail outward—honoring eight Asian neighbors under glowing silk lanterns.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-6 px-10 lg:px-14 pb-9 pt-5 border-t border-[#F0C764]/45 bg-[#1B0C11]/72 backdrop-blur-[2px]">
        <div>
          <p className="text-xs text-[#F0C764] tabular-nums">Chapter 1 · Previous Event</p>
          <p className="font-display text-2xl font-semibold text-[#FFF9EE] mt-1">
            Laro ng Lahi (Philippines)
          </p>
          <p className="text-xs leading-relaxed text-[#E4D3B9] mt-1.5">
            Fiesta banderitas, homegrown heritage games, shared laughter, and Pinoy teamwork.
          </p>
        </div>

        <div className="border-x border-[#F0C764]/30 px-6">
          <p className="text-xs text-[#F0C764] tabular-nums">Chapter 2 · The Crossing</p>
          <p className="font-display text-2xl font-semibold text-[#FFF9EE] mt-1">
            Setting Sail Together
          </p>
          <p className="text-xs leading-relaxed text-[#E4D3B9] mt-1.5">
            Like the ancient balangay sea traders, growth begins when strong crews cross wider seas.
          </p>
        </div>

        <div>
          <p className="text-xs text-[#F0C764] tabular-nums">Chapter 3 · Kick-Off 2027</p>
          <p className="font-display text-2xl font-semibold text-[#FFF9EE] mt-1">
            Asian Expo: 8 Nations
          </p>
          <p className="text-xs leading-relaxed text-[#E4D3B9] mt-1.5">
            Swallowtail pennants, paper lanterns, royal national costumes, and unity in diversity.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── SLIDE 04: EVENT PROGRAM & RUN OF SHOW ────────────────────────────────── */
export function SlideProgram() {
  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-11 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="flex items-end justify-between border-b-2 border-[#8E1B1E] pb-3.5">
        <div className="flex items-center gap-3">
          <HankoSeal label="03" />
          <div>
            <p className="text-xs text-[#8E1B1E] font-medium">Suggested Run of Show</p>
            <h2 className="font-display text-[clamp(1.85rem,2.9vw,2.55rem)] leading-tight font-semibold text-[#1F1714]">
              Kick-Off 2027 Event Program
            </h2>
          </div>
        </div>
        <p className="text-xs text-[#665347] tabular-nums text-right">
          8 Segments · Est. 3 hrs 15 min total
        </p>
      </div>

      <div className="divide-y divide-[#8E1B1E]/15 my-auto border-b border-[#8E1B1E]/15">
        {PROGRAM_FLOW.map((item, idx) => (
          <div
            key={item.slot}
            className={`grid grid-cols-12 items-baseline gap-4 px-3 py-2 text-[13px] ${
              idx % 2 === 1 ? 'bg-[#F4E7CC]/55' : ''
            }`}
          >
            <div className="col-span-1 text-xs font-bold text-[#8E1B1E] tabular-nums">
              {item.slot}
            </div>
            <div className="col-span-4 font-semibold text-[#1F1714]">{item.segment}</div>
            <div className="col-span-2 text-xs font-medium text-[#124E42]">{item.lead}</div>
            <div className="col-span-4 text-xs leading-relaxed text-[#46362C]">
              {item.highlight}
            </div>
            <div className="col-span-1 text-xs font-medium text-[#8E1B1E] tabular-nums text-right whitespace-nowrap">
              {item.duration}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-[#665347] pt-2 relative z-10">
        <span>Formal Opening &amp; Strategy (Part I: 75 min)</span>
        <span>Parade, Games, Awarding &amp; Closing (Part II: 120 min)</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 05: PRES. SUNVER + 2026 REVIEW + 2027 OUTLOOK ──────────────────── */
export function SlideLeadership() {
  const blocks = [
    {
      kicker: 'Opening Keynote',
      title: '2025 Achievements Address',
      speaker: 'Pres. Sunver',
      bg: 'bg-[#7A1418] text-[#FDF6E7]',
      sub: 'text-[#F0C764]',
      bullet: 'text-[#F0C764]',
      body: 'text-[#F2E3DC]',
      points: [
        'Celebrate foundational wins and breakthrough efforts achieved in 2025.',
        'Recognize key teams, loyal contributors, and defining leadership milestones.',
        'Set a grounded tone of gratitude before unveiling the year ahead.',
      ],
      note: 'Insert 3–4 headline metrics & personal tribute photos prior to event day.',
    },
    {
      kicker: 'Retrospective Showcase',
      title: 'What We Did in 2026',
      speaker: 'Department Leads',
      bg: 'bg-[#124E42] text-[#FDF6E7]',
      sub: 'text-[#F0C764]',
      bullet: 'text-[#F0C764]',
      body: 'text-[#E1EEEA]',
      points: [
        'Recap flagship projects, operational improvements, and client successes.',
        'Share candid culture highlights—including our Laro ng Lahi gallery reel.',
        'Capture honest lessons learned that prepare our crew for bigger waters.',
      ],
      note: 'Recommended visual: 90-second photo montage + concise timeline deck.',
    },
    {
      kicker: 'Forward Horizon',
      title: 'What to Look Forward to in 2027',
      speaker: 'Executive Team',
      bg: 'bg-[#101F33] text-[#FDF6E7]',
      sub: 'text-[#F0C764]',
      bullet: 'text-[#F0C764]',
      body: 'text-[#DEE6EF]',
      points: [
        'Unveil core 2027 priorities, upcoming initiatives, and team milestones.',
        'Align departments around cross-functional collaboration and service quality.',
        'Launch the year with clear energy, shared ownership, and optimism.',
      ],
      note: 'Close directly with the transition cue into the Asian Nations Parade.',
    },
  ];

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-12 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="border-b-2 border-[#8E1B1E] pb-3.5 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <HankoSeal label="04" />
          <div>
            <p className="text-xs text-[#8E1B1E] font-medium">Strategic Segment Blueprint</p>
            <h2 className="font-display text-[clamp(1.85rem,2.9vw,2.65rem)] leading-tight font-semibold text-[#1F1714]">
              Honoring Our Journey, Charting 2027
            </h2>
          </div>
        </div>
        <span className="text-xs text-[#665347] tabular-nums">Part I · 60 min total</span>
      </div>

      <div className="grid grid-cols-3 gap-6 my-auto pt-3 relative z-10">
        {blocks.map((b, idx) => (
          <div
            key={b.title}
            className={`${b.bg} p-6 border border-[#D4A23A]/65 flex flex-col justify-between min-h-[330px]`}
          >
            <div>
              <div className={`flex items-center justify-between text-xs ${b.sub}`}>
                <span>{b.kicker}</span>
                <span className="tabular-nums font-semibold">0{idx + 1}</span>
              </div>
              <h3 className="font-display text-[25px] leading-[1.14] font-semibold mt-2.5">
                {b.title}
              </h3>
              <p className={`text-xs font-medium mt-1.5 ${b.sub}`}>Lead: {b.speaker}</p>

              <ul className={`mt-4 space-y-2.5 text-[12.5px] leading-relaxed ${b.body}`}>
                {b.points.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span className={`${b.bullet} shrink-0`} aria-hidden="true">
                      ◆
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[11px] italic text-[#E8D9BF] border-t border-white/20 pt-3 mt-4">
              {b.note}
            </p>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 06: MISS UNIVERSE PARADE FORMAT ────────────────────────────────── */
export function SlideParadeFormat() {
  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-12 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="border-b-2 border-[#8E1B1E] pb-3.5 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <HankoSeal label="05" />
          <div>
            <p className="text-xs text-[#8E1B1E] font-medium">Signature Entrance Experience</p>
            <h2 className="font-display text-[clamp(1.85rem,2.9vw,2.65rem)] leading-tight font-semibold text-[#1F1714]">
              Miss Universe–Style Parade of Nations
            </h2>
          </div>
        </div>
        <span className="text-xs text-[#665347]">8 Teams · Approx. 3–4 min each</span>
      </div>

      <div className="grid grid-cols-12 gap-9 my-auto items-center relative z-10">
        <div className="col-span-7">
          <p className="text-xs font-medium tracking-[0.06em] text-[#8E1B1E] mb-2.5">
            Stage Walk &amp; Microphone Choreography
          </p>
          <div className="bg-[#1E0E13] text-[#FDF6E7] p-6 border-2 border-[#D4A23A]">
            <svg
              viewBox="0 0 600 260"
              className="w-full h-auto"
              role="img"
              aria-label="Stage walk diagram showing Curtain Reveal, Forward Runway, Pose Mark, Microphone Shoutout, and Final Crescent Tableau"
            >
              {/* Decorative top lantern markers */}
              <circle cx="150" cy="24" r="6" fill="#B8252A" stroke="#F0C764" strokeWidth="1" />
              <circle cx="450" cy="24" r="6" fill="#B8252A" stroke="#F0C764" strokeWidth="1" />

              {/* Backstage arch */}
              <rect
                x="180"
                y="14"
                width="240"
                height="28"
                rx="2"
                fill="#7A1418"
                stroke="#F0C764"
                strokeWidth="1.2"
              />
              <text
                x="300"
                y="32"
                textAnchor="middle"
                fill="#FFF4D8"
                fontSize="11"
                letterSpacing="1.3"
                fontWeight="600"
              >
                01. LANTERN ARCH REVEAL
              </text>

              <line
                x1="300"
                y1="48"
                x2="300"
                y2="162"
                stroke="#F0C764"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              <circle cx="300" cy="106" r="5.5" fill="#F0C764" />
              <text x="320" y="104" fill="#FFF9EE" fontSize="11.5" fontWeight="600">
                02. Cultural Pose &amp; Fan/Prop Cue
              </text>
              <text x="320" y="119" fill="#E3D2B6" fontSize="10">
                Hold 3 seconds for photography
              </text>

              <circle cx="300" cy="176" r="11" fill="#8E1B1E" stroke="#F0C764" strokeWidth="1.8" />
              <circle cx="300" cy="176" r="3.8" fill="#FFF4D8" />
              <text x="300" y="207" textAnchor="middle" fill="#F0C764" fontSize="11.5" fontWeight="600">
                03. Microphone Mark — Signature Shoutout
              </text>
              <text x="300" y="223" textAnchor="middle" fill="#E3D2B6" fontSize="10">
                “From [cultural hook]... Team [Name], [COUNTRY]!”
              </text>

              <path
                d="M 284 176 Q 150 185 88 128"
                fill="none"
                stroke="#F0C764"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <path
                d="M 316 176 Q 450 185 512 128"
                fill="none"
                stroke="#F0C764"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <text x="90" y="114" textAnchor="middle" fill="#F0C764" fontSize="10">
                04. Left Arc
              </text>
              <text x="510" y="114" textAnchor="middle" fill="#F0C764" fontSize="10">
                04. Right Arc
              </text>

              <line
                x1="40"
                y1="244"
                x2="560"
                y2="244"
                stroke="#D4A23A"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text x="300" y="256" textAnchor="middle" fill="#E8D7B9" fontSize="9.5" letterSpacing="1.8">
                AUDIENCE &amp; JUDGES TABLE
              </text>
            </svg>
          </div>
          <p className="text-[11px] text-[#665347] italic mt-2">
            All eight groups finish on stage together in a unified crescent tableau before the
            first themed game begins.
          </p>
        </div>

        <div className="col-span-5">
          <p className="text-xs font-medium tracking-[0.06em] text-[#8E1B1E] mb-2.5">
            Parade Scoring Weights
          </p>
          <div className="divide-y divide-[#8E1B1E]/18 border-y-2 border-[#8E1B1E]">
            {JUDGING_CRITERIA.map((c) => (
              <div key={c.label} className="py-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold text-[#1F1714]">{c.label}</span>
                  <span className="text-sm font-bold text-[#8E1B1E] tabular-nums">{c.weight}</span>
                </div>
                <p className="text-xs leading-relaxed text-[#4F4036] mt-1">{c.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 text-xs leading-relaxed text-[#FDF6E7] bg-[#124E42] p-4 border border-[#D4A23A]/60">
            <span className="font-semibold text-[#F0C764]">Respectful Styling Guide: </span>
            Encourage authentic fabrics, graceful posture, and positive storytelling—celebrating
            each nation’s heritage with dignity and pride.
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 16: THEMED GAMES ───────────────────────────────────────────────── */
export function SlideGames() {
  const cardColors = [
    'bg-[#8E1B1E] text-[#FDF6E7]',
    'bg-[#101F33] text-[#FDF6E7]',
    'bg-[#124E42] text-[#FDF6E7]',
    'bg-[#7A4B12] text-[#FDF6E7]',
  ];

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-12 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="border-b-2 border-[#8E1B1E] pb-3.5 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <HankoSeal label="07" />
          <div>
            <p className="text-xs text-[#8E1B1E] font-medium">Interactive Team Challenges</p>
            <h2 className="font-display text-[clamp(1.85rem,2.9vw,2.65rem)] leading-tight font-semibold text-[#1F1714]">
              Ports of Asia: Themed Games
            </h2>
          </div>
        </div>
        <span className="text-xs text-[#665347] tabular-nums">4 Rounds · 50 min total</span>
      </div>

      <div className="grid grid-cols-2 gap-5 my-auto relative z-10">
        {THEMED_GAMES.map((g, idx) => (
          <div
            key={g.number}
            className={`${cardColors[idx % cardColors.length]} p-5 border border-[#D4A23A]/65 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-baseline justify-between gap-4 text-xs text-[#F0C764]">
                <span>
                  <span className="font-bold tabular-nums">{g.number}.</span> {g.inspiration}
                </span>
                <span className="tabular-nums whitespace-nowrap">{g.duration}</span>
              </div>
              <h3 className="font-display text-[25px] leading-tight font-semibold mt-1">
                {g.title}
              </h3>
              <p className="text-[12.5px] font-medium text-[#FFF4DE] mt-1.5">{g.objective}</p>
              <p className="text-xs leading-relaxed text-[#E7D8C5] mt-1.5">{g.howToPlay}</p>
            </div>
            <p className="text-[11px] text-[#F0C764] mt-3 pt-2 border-t border-white/15">
              Format: {g.format}
            </p>
          </div>
        ))}
      </div>

      <div className="text-xs text-[#665347] flex items-center justify-between pt-1 relative z-10">
        <span>Spirit Carryover: All games keep the inclusive, high-energy feel of Laro ng Lahi.</span>
        <span>Stage-safe, non-messy props recommended</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 17: 20 SUGGESTED GAMES BANK ────────────────────────────────────── */
type GameRegionFilter = 'All' | 'East Asia' | 'South & SE Asia' | 'Central Asia';

export function SlideBonusGames() {
  const [regionFilter, setRegionFilter] = useState<GameRegionFilter>('All');

  const filters: GameRegionFilter[] = ['All', 'East Asia', 'South & SE Asia', 'Central Asia'];

  const visibleGames = BONUS_GAMES.filter((g) => {
    if (regionFilter === 'All') return true;
    if (regionFilter === 'South & SE Asia') {
      return g.region === 'South Asia' || g.region === 'Southeast Asia';
    }
    return g.region === regionFilter;
  });

  const mid = Math.ceil(visibleGames.length / 2);
  const leftCol = visibleGames.slice(0, mid);
  const rightCol = visibleGames.slice(mid);

  const renderRow = (g: (typeof BONUS_GAMES)[number]) => (
    <div
      key={g.number}
      className="py-1.5 border-b border-[#8E1B1E]/14 flex items-start gap-2.5 min-w-0"
    >
      <span className="text-[10.5px] font-bold text-[#8E1B1E] tabular-nums w-5 shrink-0 pt-[2px]">
        {g.number}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2 leading-tight">
          <span className="text-[12px] font-semibold text-[#1F1714] truncate">{g.title}</span>
          <span className="text-[10px] font-medium text-[#124E42] whitespace-nowrap shrink-0">
            {g.country}
          </span>
        </div>
        <p className="text-[10px] leading-[1.28] text-[#4B3B31] mt-0.5 line-clamp-2">
          {g.mechanic}
        </p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] px-8 lg:px-10 pt-6 pb-5 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="flex items-end justify-between gap-4 border-b-2 border-[#8E1B1E] pb-2.5 relative z-10">
        <div className="flex items-center gap-3 min-w-0">
          <HankoSeal label="08" />
          <div className="min-w-0">
            <p className="text-[11px] text-[#8E1B1E] font-medium leading-none">
              Extra Activity Bank · All 8 Nations Represented
            </p>
            <h2 className="font-display text-[clamp(1.65rem,2.45vw,2.15rem)] leading-tight font-semibold text-[#1F1714] mt-0.5">
              20 Suggested Asian Games &amp; Mechanics
            </h2>
          </div>
        </div>

        {/* Interactive region filter tabs */}
        <div className="flex items-center gap-1 bg-[#F4E7CC] border border-[#D4A23A]/70 p-0.5 shrink-0">
          {filters.map((f) => {
            const active = regionFilter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setRegionFilter(f)}
                className={`px-2.5 py-1 text-[10.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#8E1B1E] text-[#FDF6E7]'
                    : 'text-[#5C4B3F] hover:text-[#1F1714]'
                }`}
              >
                {f === 'All' ? 'All 20' : f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Balanced 2-column directory */}
      <div className="grid grid-cols-2 gap-x-8 my-auto pt-1 relative z-10">
        <div className="min-w-0">{leftCol.map(renderRow)}</div>
        <div className="min-w-0">{rightCol.map(renderRow)}</div>
      </div>

      <div className="flex items-center justify-between text-[10.5px] text-[#665347] pt-1 relative z-10">
        <span className="tabular-nums">
          Showing {visibleGames.length} of 20 games · China · Japan · South Korea · India · Vietnam · Indonesia · Thailand · Kazakhstan
        </span>
        <span>Stage-safe &amp; scalable for 8 teams</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 18: AWARDING & RECOGNITION ─────────────────────────────────────── */
export function SlideAwarding() {
  const styles = [
    'bg-[#7A1418] text-[#FDF6E7] border-[#F0C764]',
    'bg-[#124E42] text-[#FDF6E7] border-[#D4A23A]/65',
    'bg-[#101F33] text-[#FDF6E7] border-[#D4A23A]/65',
    'bg-[#F4E7CC] text-[#1F1714] border-[#8E1B1E]/40',
  ];

  return (
    <div className="relative w-full h-full bg-silk-slide text-[#1F1714] p-9 lg:p-12 flex flex-col justify-between overflow-hidden">
      <CornerFretwork tone="crimson" />

      <div className="border-b-2 border-[#8E1B1E] pb-3.5 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <HankoSeal label="09" />
          <div>
            <p className="text-xs text-[#8E1B1E] font-medium">Recognition &amp; Honors</p>
            <h2 className="font-display text-[clamp(1.85rem,2.9vw,2.65rem)] leading-tight font-semibold text-[#1F1714]">
              Awarding Ceremony Categories
            </h2>
          </div>
        </div>
        <span className="text-xs text-[#665347]">Presented by Pres. Sunver &amp; Jury Panel</span>
      </div>

      <div className="grid grid-cols-2 gap-6 my-auto relative z-10">
        {AWARD_CATEGORIES.map((award, idx) => {
          const isLight = idx === 3;
          return (
            <div
              key={award.category}
              className={`p-6 border flex flex-col justify-between min-h-[184px] ${styles[idx]}`}
            >
              <div>
                <div
                  className={`text-xs flex items-center justify-between ${
                    isLight ? 'text-[#8E1B1E]' : 'text-[#F0C764]'
                  }`}
                >
                  <span>{award.recipientType}</span>
                  <span className="tabular-nums font-semibold">0{idx + 1}</span>
                </div>
                <h3 className="font-display text-[28px] leading-tight font-semibold mt-1.5">
                  {award.category}
                </h3>
                <p
                  className={`text-[12.5px] leading-relaxed mt-2 ${
                    isLight ? 'text-[#3B2E27]' : 'text-[#EFE3CE]'
                  }`}
                >
                  {award.criteria}
                </p>
              </div>
              <p
                className={`text-xs pt-3 mt-3 border-t ${
                  isLight
                    ? 'border-[#8E1B1E]/25 text-[#5F4B3D]'
                    : 'border-[#F0C764]/35 text-[#F4D58D]'
                }`}
              >
                Suggested Recognition: {award.prizeIdea}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-[#665347] pt-2 relative z-10">
        <span>Balanced scoring: 50% Parade of Nations · 50% Ports of Asia Games</span>
        <span>All 8 teams receive commemorative Voyage Certificates</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2.5 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}

/* ── SLIDE 18: CLOSING & NEXT STEPS ───────────────────────────────────────── */
export function SlideClosing({ onJump }: { onJump: (slide: number) => void }) {
  const steps = [
    { num: '01', title: 'Approve Theme & Date', detail: 'Sign off on Asian Expo title and venue layout.' },
    { num: '02', title: 'Draw 8 Country Teams', detail: 'Randomize or assign departments across nations.' },
    { num: '03', title: 'Send Costume Briefs', detail: 'Share Slides 09–16 reference & shoutout guides.' },
    { num: '04', title: 'Hold Stage Rehearsal', detail: 'Run sound cues, runway walk, and game timing.' },
  ];

  return (
    <div className="relative w-full h-full bg-[#1C0B0F] text-[#FDF6E7] overflow-hidden">
      <SafeBackdrop
        src={DECK_IMAGES.heroExpo}
        alt="Illuminated maritime Asian Expo pavilion at night"
        className="object-bottom opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A090D]/96 via-[#2E0E15]/80 to-[#101F33]/72" />
      <FloatingPetals count={10} />
      <CornerFretwork tone="gold" />

      <div className="relative z-10 w-full h-full p-10 lg:p-14 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#F0C764]">
          <span>10 · Closing &amp; Committee Action Plan</span>
          <span>Kick-Off 2027</span>
        </div>

        <div className="max-w-3xl">
          <div className="w-12 h-[2px] bg-[#F0C764] mb-5" />
          <h2 className="font-display text-[clamp(2.25rem,4.1vw,3.7rem)] leading-[1.05] font-semibold text-[#FFF9EE] text-balance">
            Ready to Set Sail Together in 2027
          </h2>
          <p className="font-display italic text-xl lg:text-2xl text-[#F0C764] mt-3">
            From our Philippine home harbor to eight vibrant horizons—one crew, one vision.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-4 gap-6 border-t border-[#F0C764]/40 pt-5">
            {steps.map((s) => (
              <div key={s.num}>
                <span className="text-xs font-semibold text-[#F0C764] tabular-nums">{s.num}.</span>
                <p className="font-display text-xl font-semibold text-[#FFF9EE] mt-1">{s.title}</p>
                <p className="text-xs leading-relaxed text-[#E4D3B9] mt-1">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/12 text-xs text-[#E4D3B9]">
            <span>Thank you · Pres. Sunver &amp; Executive Committee</span>
            <button
              type="button"
              onClick={() => onJump(1)}
              className="text-[#1A090D] bg-[#F0C764] hover:bg-[#FAD986] font-semibold px-3.5 py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Return to Cover
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-3 bg-wave-trim pointer-events-none opacity-65" />
    </div>
  );
}
