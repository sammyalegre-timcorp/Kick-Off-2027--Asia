import {
  AWARD_CATEGORIES,
  BONUS_GAMES,
  COMPILATION_YOUTUBE_URL,
  INTRO_VIDEO_REELS,
  JUDGING_CRITERIA,
  NATIONS,
  PROGRAM_FLOW,
  SLIDES,
  THEMED_GAMES,
  type AwardItem,
  type BonusGame,
  type IntroVideoRef,
  type NationDelegation,
  type ProgramItem,
  type ThemedGame,
} from './deckData';

export interface JudgingItem {
  label: string;
  weight: string;
  detail: string;
}

export interface ConceptPillar {
  num: string;
  title: string;
  body: string;
}

export interface BridgeChapter {
  tag: string;
  title: string;
  body: string;
}

export interface LeadershipBlock {
  kicker: string;
  title: string;
  speaker: string;
  points: string[];
  note: string;
}

export interface ClosingStep {
  num: string;
  title: string;
  detail: string;
}

export interface SlideMetaOverride {
  shortTitle: string;
  speakerNotes: string;
}

export interface DeckContent {
  cover: {
    kicker: string;
    badge: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    footerMeta: string;
    ctaLabel: string;
  };
  concept: {
    sectionLabel: string;
    badge: string;
    heading: string;
    body: string;
    identityKicker: string;
    identityTitle: string;
    formatValue: string;
    groupsValue: string;
    paletteValue: string;
    pillars: ConceptPillar[];
  };
  bridge: {
    leftTag: string;
    rightTag: string;
    heading: string;
    body: string;
    chapters: BridgeChapter[];
  };
  program: {
    kicker: string;
    heading: string;
    summary: string;
    footerLeft: string;
    footerRight: string;
    items: ProgramItem[];
  };
  leadership: {
    kicker: string;
    heading: string;
    summary: string;
    blocks: LeadershipBlock[];
  };
  paradeFormat: {
    kicker: string;
    heading: string;
    summary: string;
    diagramNote: string;
    guideTitle: string;
    guideText: string;
    criteria: JudgingItem[];
  };
  introVideos: {
    kicker: string;
    heading: string;
    compilationLabel: string;
    compilationUrl: string;
    footerLeft: string;
    footerRight: string;
    reels: IntroVideoRef[];
  };
  nationsGallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    footerLeft: string;
    footerRight: string;
  };
  nations: NationDelegation[];
  games: {
    kicker: string;
    heading: string;
    summary: string;
    footerLeft: string;
    footerRight: string;
    items: ThemedGame[];
  };
  bonusGames: {
    kicker: string;
    heading: string;
    footerRight: string;
    items: BonusGame[];
  };
  awarding: {
    kicker: string;
    heading: string;
    presenterNote: string;
    footerLeft: string;
    footerRight: string;
    items: AwardItem[];
  };
  closing: {
    leftTag: string;
    rightTag: string;
    heading: string;
    subtitle: string;
    steps: ClosingStep[];
    signoff: string;
    ctaLabel: string;
  };
  slidesMeta: Record<number, SlideMetaOverride>;
}

const STORAGE_KEY = 'asian_expo_2027_deck_v1';

export function createDefaultDeckContent(): DeckContent {
  const slidesMeta: Record<number, SlideMetaOverride> = {};
  for (const s of SLIDES) {
    slidesMeta[s.number] = {
      shortTitle: s.shortTitle,
      speakerNotes: s.speakerNotes,
    };
  }

  return {
    cover: {
      kicker: 'Kick-Off 2027 · Theme Proposal',
      badge: 'Asian Expo Edition',
      eyebrow: 'From Laro ng Lahi to All of Asia',
      title: 'Setting Sail Across Asia',
      subtitle: 'Unity in Diversity',
      description:
        'A vibrant cultural exhibition expanding last year’s Laro ng Lahi celebration from our Philippine roots into a grand voyage across eight Asian nations.',
      footerMeta:
        '2025 Address by Pres. Sunver · 2026 Review & 2027 Outlook · 8 National Delegations',
      ctaLabel: 'Begin Presentation →',
    },
    concept: {
      sectionLabel: 'Concept Rationale',
      badge: 'Asian Expo 2027',
      heading: 'Why an Asian Expo for Kick-Off 2027?',
      body: 'An annual kick-off sets the emotional compass for the entire year ahead. By framing 2027 as a vibrant maritime festival, we replace ordinary town-hall seating with silk lanterns, music, pride, and collective ambition—celebrating every team’s identity while sailing forward on one shared vessel.',
      identityKicker: 'Proposed Theme Identity',
      identityTitle: '“Setting Sail Across Asia: Unity in Diversity”',
      formatValue: 'Town Hall + Cultural Expo',
      groupsValue: '8 Delegations',
      paletteValue: 'Crimson, Gold, Jade & Indigo',
      pillars: [
        {
          num: '01',
          title: 'Cultural Discovery',
          body: 'Each group steps into an Asian nation—researching silk craft, attire, music, and greetings for an unforgettable festival entrance.',
        },
        {
          num: '02',
          title: 'Executive Alignment',
          body: 'A focused opening half anchors the event in gratitude for 2025 achievements, honest 2026 reflection, and shared 2027 direction.',
        },
        {
          num: '03',
          title: 'Playful Solidarity',
          body: 'Team-based challenges carry the familiar warmth of Laro ng Lahi across regional trade routes, rewarding teamwork and joy.',
        },
      ],
    },
    bridge: {
      leftTag: '02 · The Narrative Thread',
      rightTag: 'From Local Roots to Continental Horizon',
      heading: 'From Laro ng Lahi to All of Asia',
      body: 'When we celebrated Laro ng Lahi, swaying banderitas and Filipino spirit filled the room. In 2027, that same festival energy sets sail outward—honoring eight Asian neighbors under glowing silk lanterns.',
      chapters: [
        {
          tag: 'Chapter 1 · Previous Event',
          title: 'Laro ng Lahi (Philippines)',
          body: 'Fiesta banderitas, homegrown heritage games, shared laughter, and Pinoy teamwork.',
        },
        {
          tag: 'Chapter 2 · The Crossing',
          title: 'Setting Sail Together',
          body: 'Like the ancient balangay sea traders, growth begins when strong crews cross wider seas.',
        },
        {
          tag: 'Chapter 3 · Kick-Off 2027',
          title: 'Asian Expo: 8 Nations',
          body: 'Swallowtail pennants, paper lanterns, royal national costumes, and unity in diversity.',
        },
      ],
    },
    program: {
      kicker: 'Suggested Run of Show',
      heading: 'Kick-Off 2027 Event Program',
      summary: '8 Segments · Est. 3 hrs 15 min total',
      footerLeft: 'Formal Opening & Strategy (Part I: 75 min)',
      footerRight: 'Parade, Games, Awarding & Closing (Part II: 120 min)',
      items: PROGRAM_FLOW.map((item) => ({ ...item })),
    },
    leadership: {
      kicker: 'Strategic Segment Blueprint',
      heading: 'Honoring Our Journey, Charting 2027',
      summary: 'Part I · 60 min total',
      blocks: [
        {
          kicker: 'Opening Keynote',
          title: '2025 Achievements Address',
          speaker: 'Pres. Sunver',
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
          points: [
            'Unveil core 2027 priorities, upcoming initiatives, and team milestones.',
            'Align departments around cross-functional collaboration and service quality.',
            'Launch the year with clear energy, shared ownership, and optimism.',
          ],
          note: 'Close directly with the transition cue into the Asian Nations Parade.',
        },
      ],
    },
    paradeFormat: {
      kicker: 'Signature Entrance Experience',
      heading: 'Miss Universe–Style Parade of Nations',
      summary: '8 Teams · Approx. 3–4 min each',
      diagramNote:
        'All eight groups finish on stage together in a unified crescent tableau before the first themed game begins.',
      guideTitle: 'Respectful Styling Guide: ',
      guideText:
        'Encourage authentic fabrics, graceful posture, and positive storytelling—celebrating each nation’s heritage with dignity and pride.',
      criteria: JUDGING_CRITERIA.map((c) => ({ ...c })),
    },
    introVideos: {
      kicker: '06 · Stage Reference Reel · Click Any Card to Preview or Load Video',
      heading: 'Miss Universe Country Introductions',
      compilationLabel: 'Full Compilation on YouTube',
      compilationUrl: COMPILATION_YOUTUBE_URL,
      footerLeft:
        'Tip: Load downloaded MP4 clips inside any card for seamless offline playback on event day.',
      footerRight: '9 intro references · 100% stage-ready cues',
      reels: INTRO_VIDEO_REELS.map((v) => ({ ...v })),
    },
    nationsGallery: {
      kicker: 'Participating Delegations · Women’s & Men’s Attire',
      heading: 'Eight Nations, Sixteen National Costumes',
      subtitle: 'Click any nation to open its entrance spotlight',
      footerLeft: 'East Asia · South Asia · Southeast Asia · Central Asia',
      footerRight:
        'Slides 09 – 16 show full Women’s & Men’s attire references & Miss Universe lines',
    },
    nations: NATIONS.map((n) => ({
      ...n,
      keyElements: [...n.keyElements],
    })),
    games: {
      kicker: 'Interactive Team Challenges',
      heading: 'Ports of Asia: Themed Games',
      summary: '4 Rounds · 50 min total',
      footerLeft:
        'Spirit Carryover: All games keep the inclusive, high-energy feel of Laro ng Lahi.',
      footerRight: 'Stage-safe, non-messy props recommended',
      items: THEMED_GAMES.map((g) => ({ ...g })),
    },
    bonusGames: {
      kicker: 'Extra Activity Bank · All 8 Nations Represented',
      heading: '20 Suggested Asian Games & Mechanics',
      footerRight: 'Stage-safe & scalable for 8 teams',
      items: BONUS_GAMES.map((g) => ({ ...g })),
    },
    awarding: {
      kicker: 'Recognition & Honors',
      heading: 'Awarding Ceremony Categories',
      presenterNote: 'Presented by Pres. Sunver & Jury Panel',
      footerLeft: 'Balanced scoring: 50% Parade of Nations · 50% Ports of Asia Games',
      footerRight: 'All 8 teams receive commemorative Voyage Certificates',
      items: AWARD_CATEGORIES.map((a) => ({ ...a })),
    },
    closing: {
      leftTag: '10 · Closing & Committee Action Plan',
      rightTag: 'Kick-Off 2027',
      heading: 'Ready to Set Sail Together in 2027',
      subtitle:
        'From our Philippine home harbor to eight vibrant horizons—one crew, one vision.',
      steps: [
        {
          num: '01',
          title: 'Approve Theme & Date',
          detail: 'Sign off on Asian Expo title and venue layout.',
        },
        {
          num: '02',
          title: 'Draw 8 Country Teams',
          detail: 'Randomize or assign departments across nations.',
        },
        {
          num: '03',
          title: 'Send Costume Briefs',
          detail: 'Share Slides 09–16 reference & shoutout guides.',
        },
        {
          num: '04',
          title: 'Hold Stage Rehearsal',
          detail: 'Run sound cues, runway walk, and game timing.',
        },
      ],
      signoff: 'Thank you · Pres. Sunver & Executive Committee',
      ctaLabel: 'Return to Cover',
    },
    slidesMeta,
  };
}

export function loadDeckContent(): DeckContent {
  const defaults = createDefaultDeckContent();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<DeckContent>;
    return {
      cover: { ...defaults.cover, ...(parsed.cover ?? {}) },
      concept: {
        ...defaults.concept,
        ...(parsed.concept ?? {}),
        pillars: Array.isArray(parsed.concept?.pillars) && parsed.concept.pillars.length === 3
          ? parsed.concept.pillars
          : defaults.concept.pillars,
      },
      bridge: {
        ...defaults.bridge,
        ...(parsed.bridge ?? {}),
        chapters: Array.isArray(parsed.bridge?.chapters) && parsed.bridge.chapters.length === 3
          ? parsed.bridge.chapters
          : defaults.bridge.chapters,
      },
      program: {
        ...defaults.program,
        ...(parsed.program ?? {}),
        items: Array.isArray(parsed.program?.items) && parsed.program.items.length > 0
          ? parsed.program.items
          : defaults.program.items,
      },
      leadership: {
        ...defaults.leadership,
        ...(parsed.leadership ?? {}),
        blocks: Array.isArray(parsed.leadership?.blocks) && parsed.leadership.blocks.length === 3
          ? parsed.leadership.blocks
          : defaults.leadership.blocks,
      },
      paradeFormat: {
        ...defaults.paradeFormat,
        ...(parsed.paradeFormat ?? {}),
        criteria: Array.isArray(parsed.paradeFormat?.criteria) && parsed.paradeFormat.criteria.length > 0
          ? parsed.paradeFormat.criteria
          : defaults.paradeFormat.criteria,
      },
      introVideos: {
        ...defaults.introVideos,
        ...(parsed.introVideos ?? {}),
        reels: Array.isArray(parsed.introVideos?.reels) && parsed.introVideos.reels.length === defaults.introVideos.reels.length
          ? parsed.introVideos.reels.map((r, i) => ({
              ...defaults.introVideos.reels[i],
              ...r,
              // Always keep bundled image refs safe unless user didn't touch them
              imageSrc: defaults.introVideos.reels[i].imageSrc,
              cropSide: defaults.introVideos.reels[i].cropSide,
            }))
          : defaults.introVideos.reels,
      },
      nationsGallery: { ...defaults.nationsGallery, ...(parsed.nationsGallery ?? {}) },
      nations: Array.isArray(parsed.nations) && parsed.nations.length === defaults.nations.length
        ? parsed.nations.map((n, i) => ({
            ...defaults.nations[i],
            ...n,
            imageSrc: defaults.nations[i].imageSrc,
            maleImageSrc: defaults.nations[i].maleImageSrc,
            cropSide: defaults.nations[i].cropSide,
            maleCropSide: defaults.nations[i].maleCropSide,
            slideNumber: defaults.nations[i].slideNumber,
            id: defaults.nations[i].id,
            keyElements: Array.isArray(n.keyElements) ? n.keyElements : defaults.nations[i].keyElements,
          }))
        : defaults.nations,
      games: {
        ...defaults.games,
        ...(parsed.games ?? {}),
        items: Array.isArray(parsed.games?.items) && parsed.games.items.length > 0
          ? parsed.games.items
          : defaults.games.items,
      },
      bonusGames: {
        ...defaults.bonusGames,
        ...(parsed.bonusGames ?? {}),
        items: Array.isArray(parsed.bonusGames?.items) && parsed.bonusGames.items.length > 0
          ? parsed.bonusGames.items
          : defaults.bonusGames.items,
      },
      awarding: {
        ...defaults.awarding,
        ...(parsed.awarding ?? {}),
        items: Array.isArray(parsed.awarding?.items) && parsed.awarding.items.length > 0
          ? parsed.awarding.items
          : defaults.awarding.items,
      },
      closing: {
        ...defaults.closing,
        ...(parsed.closing ?? {}),
        steps: Array.isArray(parsed.closing?.steps) && parsed.closing.steps.length === 4
          ? parsed.closing.steps
          : defaults.closing.steps,
      },
      slidesMeta: {
        ...defaults.slidesMeta,
        ...(parsed.slidesMeta ?? {}),
      },
    };
  } catch {
    return defaults;
  }
}

export function saveDeckContent(content: DeckContent): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearDeckContent(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
