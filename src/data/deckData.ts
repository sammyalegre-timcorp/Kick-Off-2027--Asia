export const DECK_IMAGES = {
  heroExpo: '/src/assets/images/hero_asian_expo_1797845407860.jpg',
  voyageBridge: '/src/assets/images/voyage_ph_to_asia_1797845408162.jpg',
  chinaJapan: '/src/assets/images/costumes_china_japan_1797845405021.jpg',
  koreaVietnam: '/src/assets/images/costumes_korea_vietnam_1797845408678.jpg',
  indiaThailand: '/src/assets/images/costumes_india_thailand_1797845409122.jpg',
  indonesiaKazakhstan: '/src/assets/images/costumes_indonesia_kazakhstan_1797845410002.jpg',
  maleChinaJapan: '/src/assets/images/male_costumes_china_japan_1797846162086.jpg',
  maleKoreaVietnam: '/src/assets/images/male_costumes_korea_vietnam_1797846162934.jpg',
  maleIndiaThailand: '/src/assets/images/male_costumes_india_thailand_1797846164304.jpg',
  maleIndonesiaKazakhstan: '/src/assets/images/male_costumes_indonesia_kazakhstan_1797846164980.jpg',
} as const;

export interface NationDelegation {
  id: string;
  order: string;
  slideNumber: number;
  country: string;
  region: string;
  capital: string;
  costumeName: string;
  costumeSubtitle: string;
  imageSrc: string;
  cropSide: 'left' | 'right';
  /** Male counterpart national costume details */
  maleCostumeName: string;
  maleImageSrc: string;
  maleCropSide: 'left' | 'right';
  maleDetail: string;
  /** Percentage of full image width where the figure stands (used by PPTX canvas cropper) */
  cropCenterRatio: number;
  caption: string;
  accentHex: string;
  silhouetteNote: string;
  keyElements: string[];
  entranceProps: string;
  musicCue: string;
  shoutoutLine: string;
  signatureValue: string;
  speakerTip: string;
}

export const NATIONS: NationDelegation[] = [
  {
    id: 'china',
    order: '01',
    slideNumber: 9,
    country: 'China',
    region: 'East Asia',
    capital: 'Beijing',
    costumeName: 'Imperial Silk Hanfu',
    costumeSubtitle: 'Traditional ceremonial court silhouette',
    imageSrc: DECK_IMAGES.chinaJapan,
    cropSide: 'left',
    maleCostumeName: 'Dragon-Cloud Hanfu Robe',
    maleImageSrc: DECK_IMAGES.maleChinaJapan,
    maleCropSide: 'left',
    maleDetail: 'Crimson brocade ceremonial robe with jade belt sash and court headpiece.',
    cropCenterRatio: 0.25,
    caption: 'Fig. 1 — Crimson & ivory silk Hanfu featuring embroidered cranes and peonies.',
    accentHex: '#9A3412',
    silhouetteNote:
      'Layered cross-collar robes with sweeping wide sleeves symbolize harmony, prosperity, and timeless craftsmanship.',
    keyElements: [
      'Gold-threaded crane and peony motifs representing longevity',
      'Ivory silk inner lining with structured crimson outer drape',
      'Ornamental golden hairpin with delicate pearl drops',
    ],
    entranceProps: 'Folding painted silk fans or twin crimson silk lanterns carried in formation',
    musicCue: 'Guzheng and orchestral bamboo flute opening into a steady ceremonial drum swell',
    shoutoutLine:
      '“From the golden horizons of timeless heritage and bold innovation—proudly representing Team [Name], CHINA!”',
    signatureValue: 'Precision & Heritage',
    speakerTip: 'Pause two beats after the drum roll before calling out CHINA so the team can execute their fan sweep.',
  },
  {
    id: 'japan',
    order: '02',
    slideNumber: 10,
    country: 'Japan',
    region: 'East Asia',
    capital: 'Tokyo',
    costumeName: 'Furisode Kimono',
    costumeSubtitle: 'Formal long-sleeved celebratory silk',
    imageSrc: DECK_IMAGES.chinaJapan,
    cropSide: 'right',
    maleCostumeName: 'Montsuki Haori & Hakama',
    maleImageSrc: DECK_IMAGES.maleChinaJapan,
    maleCropSide: 'right',
    maleDetail: 'Indigo crested haori coat over striped pleated hakama trousers and white tie.',
    cropCenterRatio: 0.75,
    caption: 'Fig. 2 — Indigo silk Furisode adorned with vermilion chrysanthemums and woven gold obi.',
    accentHex: '#1E3A5F',
    silhouetteNote:
      'Long flowing sleeves and a sculpted gold brocade obi celebrate grace, seasonal beauty, and disciplined artistry.',
    keyElements: [
      'Deep indigo silk layered with vermilion chrysanthemum waves',
      'Hand-tied gold brocade obi sash positioned at the waist',
      'Minimalist coiffure paired with lacquer hair combs and zori sandals',
    ],
    entranceProps: 'Oil-paper wagasa parasols opened in unison at the runway midpoint',
    musicCue: 'Crisp koto arpeggios layered over soft taiko pulse',
    shoutoutLine:
      '“Guided by quiet excellence, enduring craftsmanship, and harmony in every step—Team [Name], JAPAN!”',
    signatureValue: 'Mastery & Respect',
    speakerTip: 'Encourage delegates to pause with a composed bow toward Pres. Sunver and the audience after their final line.',
  },
  {
    id: 'south-korea',
    order: '03',
    slideNumber: 11,
    country: 'South Korea',
    region: 'East Asia',
    capital: 'Seoul',
    costumeName: 'Royal Silk Hanbok',
    costumeSubtitle: 'Jeogori jacket & pleated chima skirt',
    imageSrc: DECK_IMAGES.koreaVietnam,
    cropSide: 'left',
    maleCostumeName: 'Durumagi & Baji Hanbok',
    maleImageSrc: DECK_IMAGES.maleKoreaVietnam,
    maleCropSide: 'left',
    maleDetail: 'Jade celadon durumagi coat layered over ivory jeogori and slate baji trousers.',
    cropCenterRatio: 0.23,
    caption: 'Fig. 3 — Jade celadon jeogori paired with crimson ties and warm pleated ivory chima.',
    accentHex: '#245147',
    silhouetteNote:
      'Defined by luminous curved lines and airy volume, the Hanbok embodies balance between poise and vitality.',
    keyElements: [
      'Celadon silk jeogori jacket secured with a deep crimson goreum tie',
      'Voluminous pleated ivory-gold chima skirt for graceful stage movement',
      'Suspended norigae silk tassel ornament symbolizing good fortune',
    ],
    entranceProps: 'Traditional painted buchae hand fans fanned into a synchronized half-moon arc',
    musicCue: 'Gayageum melody rising gently into modern orchestral strings',
    shoutoutLine:
      '“Where proud tradition meets tomorrow’s creativity and energy—warmest greetings from Team [Name], SOUTH KOREA!”',
    signatureValue: 'Balance & Vitality',
    speakerTip: 'A slow walk gives the pleated chima room to catch stage lighting cleanly during the turn.',
  },
  {
    id: 'india',
    order: '04',
    slideNumber: 12,
    country: 'India',
    region: 'South Asia',
    capital: 'New Delhi',
    costumeName: 'Kanjeevaram Silk Saree',
    costumeSubtitle: 'Handwoven zari brocade ceremonial drape',
    imageSrc: DECK_IMAGES.indiaThailand,
    cropSide: 'left',
    maleCostumeName: 'Royal Silk Sherwani',
    maleImageSrc: DECK_IMAGES.maleIndiaThailand,
    maleCropSide: 'left',
    maleDetail: 'Maroon-gold brocade coat paired with saffron dupatta shawl and silk safa turban.',
    cropCenterRatio: 0.24,
    caption: 'Fig. 4 — Saffron-terracotta and maroon Kanjeevaram silk woven with antique gold zari.',
    accentHex: '#8C3B14',
    silhouetteNote:
      'Six yards of continuously draped silk celebrate warmth, color mastery, and deeply woven regional storytelling.',
    keyElements: [
      'Saffron-terracotta silk body bordered by deep maroon and zari gold',
      'Sculpted pleated pallu draped cleanly across the left shoulder',
      'Temple-inspired gold necklace, jhumka earrings, and braided jasmine',
    ],
    entranceProps: 'Brass diya-inspired illuminated lamps held gracefully at chest height',
    musicCue: 'Warm sitar flourish transitioning into rhythmic tabla beats',
    shoutoutLine:
      '“Shining with vibrant diversity, fearless imagination, and timeless warmth—Team [Name], INDIA!”',
    signatureValue: 'Warmth & Brilliance',
    speakerTip: 'Keep the microphone clear of jewelry during the shoutout; invite the team to greet with a Namaste.',
  },
  {
    id: 'vietnam',
    order: '05',
    slideNumber: 13,
    country: 'Vietnam',
    region: 'Southeast Asia',
    capital: 'Hanoi',
    costumeName: 'Lotus-Embroidered Ao Dai',
    costumeSubtitle: 'Tailored silk tunic over flowing trousers',
    imageSrc: DECK_IMAGES.koreaVietnam,
    cropSide: 'right',
    maleCostumeName: 'Ao Ngu Than Brocade Tunic',
    maleImageSrc: DECK_IMAGES.maleKoreaVietnam,
    maleCropSide: 'right',
    maleDetail: 'Antique gold crane-embroidered tunic over ivory trousers with dark khan dong.',
    cropCenterRatio: 0.76,
    caption: 'Fig. 5 — Pearl-white silk Ao Dai with antique gold lotus embroidery and khan dong crown.',
    accentHex: '#9A7228',
    silhouetteNote:
      'Effortlessly fluid and refined, the Ao Dai honors resilience, elegance, and the quiet strength of the lotus.',
    keyElements: [
      'Hand-embroidered golden lotus rising cleanly along the front panel',
      'Split-panel ivory silk tunic moving smoothly over wide silk trousers',
      'Traditional circular golden khan dong ceremonial headpiece',
    ],
    entranceProps: 'Woven conical non la hats held as framing accents during the walk',
    musicCue: 'Expressive dan bau monochord echoing softly with acoustic strings',
    shoutoutLine:
      '“Rising gracefully like the golden lotus with resilience and unity—representing Team [Name], VIETNAM!”',
    signatureValue: 'Resilience & Grace',
    speakerTip: 'Gentle spotlighting from behind highlights the pearl silk and flowing split panels on the runway.',
  },
  {
    id: 'indonesia',
    order: '06',
    slideNumber: 14,
    country: 'Indonesia',
    region: 'Southeast Asia',
    capital: 'Jakarta',
    costumeName: 'Kebaya & Batik Parang',
    costumeSubtitle: 'Ivory lace bodice & hand-drawn batik wrap',
    imageSrc: DECK_IMAGES.indonesiaKazakhstan,
    cropSide: 'left',
    maleCostumeName: 'Beskap, Jarik & Blangkon',
    maleImageSrc: DECK_IMAGES.maleIndonesiaKazakhstan,
    maleCropSide: 'left',
    maleDetail: 'Tailored velvet beskap jacket, parang batik jarik wrap, and traditional blangkon.',
    cropCenterRatio: 0.19,
    caption: 'Fig. 6 — Intricate ivory lace Kebaya paired with brown-gold Batik parang wrap skirt.',
    accentHex: '#6B4423',
    silhouetteNote:
      'Woven from an archipelago of islands, Kebaya and Batik unite delicate craft with bold royal geometric rhythm.',
    keyElements: [
      'Fine ivory floral lace kebaya fastened with a gilded brooch',
      'Hand-waxed parang batik skirt signifying perseverance and leadership',
      'Sheer selendang shoulder sash paired with golden hair ornaments',
    ],
    entranceProps: 'Carved wooden accent fans or draped hand-dyed batik banners along the aisle',
    musicCue: 'Shimmering bronze gamelan chimes building to a warm festive tempo',
    shoutoutLine:
      '“Many islands, one unbreakable heartbeat—united in harmony, we are Team [Name], INDONESIA!”',
    signatureValue: 'Unity in Diversity',
    speakerTip: 'The motto “Bhinneka Tunggal Ika” literally translates to Unity in Diversity—tie it directly to the Expo title.',
  },
  {
    id: 'thailand',
    order: '07',
    slideNumber: 15,
    country: 'Thailand',
    region: 'Southeast Asia',
    capital: 'Bangkok',
    costumeName: 'Chut Thai Si Chakkraphat',
    costumeSubtitle: 'Gilded silk ensemble with pleated sabai',
    imageSrc: DECK_IMAGES.indiaThailand,
    cropSide: 'right',
    maleCostumeName: 'Suea Phra Ratchathan',
    maleImageSrc: DECK_IMAGES.maleIndiaThailand,
    maleCropSide: 'right',
    maleDetail: 'Champagne silk royal tunic with emerald chong kraben draped trousers and gold belt.',
    cropCenterRatio: 0.75,
    caption: 'Fig. 7 — Champagne gold pleated sabai over emerald woven silk with antique gold belt.',
    accentHex: '#2C5E3B',
    silhouetteNote:
      'Architectural pleats and luminous gold brocade reflect radiant hospitality, ceremony, and joyful poise.',
    keyElements: [
      'Finely pleated champagne-gold sabai silk shawl draped diagonally',
      'Emerald-green handwoven sinh wrap skirt with geometric brocade',
      'Ornate gilded belt, armlets, and sculpted chada-inspired crown',
    ],
    entranceProps: 'Garlanded gold phuang malai accents or floating lantern baskets',
    musicCue: 'Graceful khim hammered dulcimer opening into ceremonial brass chimes',
    shoutoutLine:
      '“Welcoming every horizon with radiant grace and joyful hospitality—Team [Name], THAILAND!”',
    signatureValue: 'Hospitality & Poise',
    speakerTip: 'Close the introduction with a gracious Wai greeting; verify stage clearance for the golden headpiece.',
  },
  {
    id: 'kazakhstan',
    order: '08',
    slideNumber: 16,
    country: 'Kazakhstan',
    region: 'Central Asia',
    capital: 'Astana',
    costumeName: 'Kamzol & Saukele',
    costumeSubtitle: 'Embroidered velvet coat & royal headdress',
    imageSrc: DECK_IMAGES.indonesiaKazakhstan,
    cropSide: 'right',
    maleCostumeName: 'Shapan Coat & Borik Hat',
    maleImageSrc: DECK_IMAGES.maleIndonesiaKazakhstan,
    maleCropSide: 'right',
    maleDetail: 'Midnight velvet coat with silver steppe scroll embroidery and fur-trimmed borik.',
    cropCenterRatio: 0.82,
    caption: 'Fig. 8 — Midnight velvet kamzol with silver steppe embroidery and feathered saukele crown.',
    accentHex: '#184252',
    silhouetteNote:
      'Crafted for the vast golden steppe, rich velvet and sweeping silver scrollwork embody freedom and bold ambition.',
    keyElements: [
      'Tailored midnight-teal velvet kamzol lined with ornate silver-gold trim',
      'Flowing ivory silk underdress layered beneath the structured coat',
      'Tall conical saukele headdress finished with delicate feather tuft',
    ],
    entranceProps: 'Crescent ribbon standards or eagle-wing cape flourish along the back row',
    musicCue: 'Resonant dombra strings sweeping into wide cinematic percussion',
    shoutoutLine:
      '“Spirit as boundless as the golden steppe, aiming higher together—Team [Name], KAZAKHSTAN!”',
    signatureValue: 'Ambition & Freedom',
    speakerTip: 'As the final nation, cue all 8 delegates to step forward into the grand crescent tableau immediately after.',
  },
];

export interface ProgramItem {
  slot: string;
  duration: string;
  segment: string;
  lead: string;
  highlight: string;
}

export const PROGRAM_FLOW: ProgramItem[] = [
  {
    slot: '01',
    duration: '15 min',
    segment: 'Grand Opening & Welcome Remarks',
    lead: 'Host / Event Chair',
    highlight: 'Ambient harbor lighting, sail banner reveal, welcome address framing the voyage ahead.',
  },
  {
    slot: '02',
    duration: '20 min',
    segment: '2025 Achievements Address',
    lead: 'Pres. Sunver',
    highlight: 'Keynote tribute recognizing milestone wins, team growth, and collective gratitude from 2025.',
  },
  {
    slot: '03',
    duration: '20 min',
    segment: '2026 Year in Review',
    lead: 'Department Leads',
    highlight: 'Visual highlight reel & concise recap of major projects, memories, and Laro ng Lahi moments.',
  },
  {
    slot: '04',
    duration: '20 min',
    segment: 'Looking Ahead to 2027',
    lead: 'Executive Team',
    highlight: 'Shared roadmap, growth priorities, cultural themes, and milestone goals for the new year.',
  },
  {
    slot: '05',
    duration: '35 min',
    segment: 'Parade of Asian Nations',
    lead: '8 Teams (Miss Universe Style)',
    highlight: 'National costume runway entrance, poised pause, and signature shoutout introduction per nation.',
  },
  {
    slot: '06',
    duration: '50 min',
    segment: 'Ports of Asia Themed Games',
    lead: 'Games Committee',
    highlight: 'Four interactive relay & trivia rounds connecting heritage across our 8 participating countries.',
  },
  {
    slot: '07',
    duration: '20 min',
    segment: 'Awarding & Recognition',
    lead: 'Judges & Pres. Sunver',
    highlight: 'Best Costume, Best Introduction, Unity Spirit, and Grand Voyage Champion trophies.',
  },
  {
    slot: '08',
    duration: '15 min',
    segment: 'Closing & Unity Finale',
    lead: 'Organizing Committee',
    highlight: 'All-nation group portrait beneath the sail arch, closing toast, and fellowship dinner cue.',
  },
];

export interface ThemedGame {
  number: string;
  title: string;
  inspiration: string;
  format: string;
  duration: string;
  objective: string;
  howToPlay: string;
}

export const THEMED_GAMES: ThemedGame[] = [
  {
    number: '01',
    title: 'Silk Road Relay',
    inspiration: 'China · Kazakhstan · India',
    format: '8-team timed relay',
    duration: '15 min',
    objective: 'Carry fragile ceremonial cargo across trade checkpoints without dropping a token.',
    howToPlay:
      'Pairs balance a wooden spice tray between silk sashes, pass through three port markers, and tag the next pair to complete the trade route.',
  },
  {
    number: '02',
    title: 'Compass Quiz Across Asia',
    inspiration: 'All 8 Participating Nations',
    format: 'Stage buzzer & paddle trivia',
    duration: '10 min',
    objective: 'Earn voyage points across culture, landmarks, cuisine, and 2026 company milestones.',
    howToPlay:
      'Teams raise country paddles on timed visual prompts. Double points are awarded on cross-border trivia tying Philippines to Asia.',
  },
  {
    number: '03',
    title: 'Chopstick & Pearl Exchange',
    inspiration: 'Japan · South Korea · Vietnam',
    format: 'Precision speed challenge',
    duration: '12 min',
    objective: 'Transfer wooden lacquer beads using oversized bamboo chopsticks under time pressure.',
    howToPlay:
      'Each teammate transfers two tokens into their team’s harbor bowl before handing off the chopsticks—rewarding calm focus over haste.',
  },
  {
    number: '04',
    title: 'Lantern Bridge Finale',
    inspiration: 'Indonesia · Thailand · Philippines',
    format: 'Collaborative team puzzle',
    duration: '13 min',
    objective: 'Assemble a floating lantern arch using coded clues gathered from earlier games.',
    howToPlay:
      'All team members link arms to carry interlocking paper lantern segments across the deck without touching forbidden floor lines, uniting every nation.',
  },
];

export interface AwardItem {
  category: string;
  recipientType: string;
  criteria: string;
  prizeIdea: string;
}

export const AWARD_CATEGORIES: AwardItem[] = [
  {
    category: 'Grand Voyage Champion',
    recipientType: 'Overall 1st Place Team',
    criteria: 'Highest combined score across Parade of Nations and Ports of Asia Games.',
    prizeIdea: 'Championship trophy, framed team portrait & celebratory dinner perk',
  },
  {
    category: 'Best National Costume',
    recipientType: 'Special Jury Honor',
    criteria: 'Craftsmanship, cultural authenticity, color harmony, and creative staging.',
    prizeIdea: 'Designer ribbon, medallion set & spotlight feature reel',
  },
  {
    category: 'Miss Universe Presence',
    recipientType: 'Best Introduction & Shoutout',
    criteria: 'Vocal clarity, poise, microphone timing, crowd engagement, and signature line.',
    prizeIdea: 'Ceremonial sash & commemorative plaque',
  },
  {
    category: 'Spirit of Unity Award',
    recipientType: 'Sportsmanship & Teamwork',
    criteria: 'Cheering fellow nations, fair play during games, and cohesive team energy.',
    prizeIdea: 'Golden Compass keepsake & recognition by Pres. Sunver',
  },
];

export const JUDGING_CRITERIA = [
  { label: 'Costume Authenticity & Craft', weight: '35%', detail: 'Thoughtful textiles, respectful cultural representation, and cohesive silhouette.' },
  { label: 'Stage Presence & Shoutout', weight: '30%', detail: 'Poise, confident pacing, vocal projection, and Miss Universe–style delivery.' },
  { label: 'Team Synergy & Entrance', weight: '20%', detail: 'Formation timing, tasteful props, and collective energy across delegates.' },
  { label: 'Storytelling & Theme Tie-In', weight: '15%', detail: 'Clear connection to Asian heritage and “Unity in Diversity.”' },
];

export interface BonusGame {
  number: string;
  title: string;
  country: string;
  region: 'East Asia' | 'South Asia' | 'Southeast Asia' | 'Central Asia';
  mechanic: string;
}

export const BONUS_GAMES: BonusGame[] = [
  // China (3)
  {
    number: '01',
    title: 'Jianzi Keep-Up',
    country: 'China',
    region: 'East Asia',
    mechanic: 'Teams keep a feather shuttlecock airborne using feet only; longest unbroken volley wins.',
  },
  {
    number: '02',
    title: 'Dragon Tail Tag',
    country: 'China',
    region: 'East Asia',
    mechanic: 'Players link in a single-file chain; the head tries to snatch the rival team’s tail cloth.',
  },
  {
    number: '03',
    title: 'Tangram Speed Build',
    country: 'China',
    region: 'East Asia',
    mechanic: 'Pairs race to assemble 7 wooden geometric pieces into a target boat or lantern outline.',
  },
  // Japan (3)
  {
    number: '04',
    title: 'Daruma-san Freeze',
    country: 'Japan',
    region: 'East Asia',
    mechanic: 'Advance while the caller faces away; freeze completely on turn-around or step back.',
  },
  {
    number: '05',
    title: 'Koma Top Showdown',
    country: 'Japan',
    region: 'East Asia',
    mechanic: 'Launch wooden tops into a chalk ring; longest spin or knocking rivals out wins the round.',
  },
  {
    number: '06',
    title: 'Fukuwarai Face Puzzle',
    country: 'Japan',
    region: 'East Asia',
    mechanic: 'Blindfolded player places paper facial pieces onto a board guided only by teammates’ voices.',
  },
  // South Korea (3)
  {
    number: '07',
    title: 'Ddakji Flip Battle',
    country: 'South Korea',
    region: 'East Asia',
    mechanic: 'Slam a folded paper square down onto an opponent’s square to flip it completely over.',
  },
  {
    number: '08',
    title: 'Jegichagi Volley',
    country: 'South Korea',
    region: 'East Asia',
    mechanic: 'Kick a weighted coin shuttlecock with the inner foot; most consecutive hits in 60 seconds wins.',
  },
  {
    number: '09',
    title: 'Tuho Arrow Toss',
    country: 'South Korea',
    region: 'East Asia',
    mechanic: 'Toss blunt wooden arrows from a set marker line into a narrow canister for tiered points.',
  },
  // India (2)
  {
    number: '10',
    title: 'Pithoo (Seven Stones)',
    country: 'India',
    region: 'South Asia',
    mechanic: 'Topple 7 stacked stones with a soft ball, then rebuild the tower before defenders tag you out.',
  },
  {
    number: '11',
    title: 'Kho-Kho Relay Tag',
    country: 'India',
    region: 'South Asia',
    mechanic: 'Kneeling teammates spring up on a shoulder tap to chase runners along a single direction.',
  },
  // Vietnam (2)
  {
    number: '12',
    title: 'O An Quan Relay',
    country: 'Vietnam',
    region: 'Southeast Asia',
    mechanic: 'Fast pebble-sowing board game where players drop seeds pit by pit to capture the rival bowl.',
  },
  {
    number: '13',
    title: 'Nhay Bao Sack Race',
    country: 'Vietnam',
    region: 'Southeast Asia',
    mechanic: 'Hop down and back inside a woven sack; first full team to cross and tag the line finishes.',
  },
  // Indonesia (3)
  {
    number: '14',
    title: 'Bakiak Wooden Clogs',
    country: 'Indonesia',
    region: 'Southeast Asia',
    mechanic: 'Three teammates share one strapped wooden plank and march in vocal rhythm to the finish.',
  },
  {
    number: '15',
    title: 'Balap Kelereng',
    country: 'Indonesia',
    region: 'Southeast Asia',
    mechanic: 'Balance a glass marble on a handheld spoon through a zigzag path without dropping it.',
  },
  {
    number: '16',
    title: 'Tarik Tambang Pull',
    country: 'Indonesia',
    region: 'Southeast Asia',
    mechanic: 'Two evenly matched teams pull a rope past the center ribbon line; best-of-three advances.',
  },
  // Thailand (2)
  {
    number: '17',
    title: 'Mon Son Pha Chase',
    country: 'Thailand',
    region: 'Southeast Asia',
    mechanic: 'Seated circle game; sneak a cloth behind a player, triggering a fast sprint to take their seat.',
  },
  {
    number: '18',
    title: 'Takraw Circle Keep-Up',
    country: 'Thailand',
    region: 'Southeast Asia',
    mechanic: 'Pass a light rattan ball around a circle using feet, knees, or shoulders—no hands allowed.',
  },
  // Kazakhstan (2)
  {
    number: '19',
    title: 'Asyk Disc Flick',
    country: 'Kazakhstan',
    region: 'Central Asia',
    mechanic: 'Flick a shooter disc from behind an arc to knock smaller target tokens outside the circle.',
  },
  {
    number: '20',
    title: 'Arkan Tartys Pull',
    country: 'Kazakhstan',
    region: 'Central Asia',
    mechanic: 'Seated pair-versus-pair belt pull testing balance and grip; first team across the line yields.',
  },
];

export interface IntroVideoRef {
  id: string;
  country: string;
  label: string;
  shoutout: string;
  spokenText: string;
  note: string;
  youtubeUrl: string;
  imageSrc: string;
  cropSide?: 'left' | 'right';
  featured?: boolean;
}

export const INTRO_VIDEO_REELS: IntroVideoRef[] = [
  {
    id: 'philippines',
    country: 'Philippines',
    label: 'Laro ng Lahi Callback · Classic Shoutout',
    shoutout: '“PHILIPPINES!”',
    spokenText: 'Mabuhay! Representing the pearl of the Orient Seas... PHILIPPINES!',
    note: 'Reference how iconic Filipina delegates command the mic with pause, projection, and crowd energy.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Philippines+introduction+shoutout',
    imageSrc: DECK_IMAGES.voyageBridge,
    featured: true,
  },
  {
    id: 'japan',
    country: 'Japan',
    label: 'Crisp & Iconic Delivery',
    shoutout: '“JAPAN!”',
    spokenText: 'Grace, craftsmanship, and timeless poise... JAPAN!',
    note: 'Known for sharp staccato projection followed by an effortless bow or turn.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Japan+introduction+compilation',
    imageSrc: DECK_IMAGES.chinaJapan,
    cropSide: 'right',
  },
  {
    id: 'china',
    country: 'China',
    label: 'Regal Silk Stage Entrance',
    shoutout: '“CHINA!”',
    spokenText: 'From the golden horizons of timeless heritage... CHINA!',
    note: 'Grand measured stride paired with sweeping arm posture before the mic callout.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+China+introduction+preliminary',
    imageSrc: DECK_IMAGES.chinaJapan,
    cropSide: 'left',
  },
  {
    id: 'south-korea',
    country: 'South Korea',
    label: 'Bright Poised Shoutout',
    shoutout: '“SOUTH KOREA!”',
    spokenText: 'Where proud tradition meets tomorrow’s creativity... SOUTH KOREA!',
    note: 'Clean smile, rhythmic cadence, and confident eye contact with the center camera.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Korea+introduction+preliminary',
    imageSrc: DECK_IMAGES.koreaVietnam,
    cropSide: 'left',
  },
  {
    id: 'india',
    country: 'India',
    label: 'Booming Powerhouse Intro',
    shoutout: '“INDIA!”',
    spokenText: 'Shining with vibrant diversity and fearless warmth... INDIA!',
    note: 'Commanding vocal resonance and warm Namaste hand gesture on the final hold.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+India+introduction+shoutout',
    imageSrc: DECK_IMAGES.indiaThailand,
    cropSide: 'left',
  },
  {
    id: 'vietnam',
    country: 'Vietnam',
    label: 'Flowing Stage Momentum',
    shoutout: '“VIETNAM!”',
    spokenText: 'Rising gracefully like the golden lotus... VIETNAM!',
    note: 'Energetic turn letting the Ao Dai panels float cleanly right before calling the nation.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Vietnam+introduction+shoutout',
    imageSrc: DECK_IMAGES.koreaVietnam,
    cropSide: 'right',
  },
  {
    id: 'indonesia',
    country: 'Indonesia',
    label: 'Warm High-Energy Callout',
    shoutout: '“INDONESIA!”',
    spokenText: 'Many islands, one unbreakable heartbeat... INDONESIA!',
    note: 'Passionate rising inflection that gets the entire audience cheering on cue.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Indonesia+introduction+shoutout',
    imageSrc: DECK_IMAGES.indonesiaKazakhstan,
    cropSide: 'left',
  },
  {
    id: 'thailand',
    country: 'Thailand',
    label: 'Signature Crown Energy',
    shoutout: '“THAILAND!”',
    spokenText: 'Welcoming every horizon with radiant grace... THAILAND!',
    note: 'Classic pageant punch and sustained cheer ending with a gracious Wai greeting.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Thailand+introduction+shoutout',
    imageSrc: DECK_IMAGES.indiaThailand,
    cropSide: 'right',
  },
  {
    id: 'kazakhstan',
    country: 'Kazakhstan',
    label: 'Bold Steppe Finale',
    shoutout: '“KAZAKHSTAN!”',
    spokenText: 'Spirit as boundless as the golden steppe... KAZAKHSTAN!',
    note: 'Tall, commanding stance anchoring the end of the parade before the group tableaux.',
    youtubeUrl:
      'https://www.youtube.com/results?search_query=Miss+Universe+Kazakhstan+introduction+preliminary',
    imageSrc: DECK_IMAGES.indonesiaKazakhstan,
    cropSide: 'right',
  },
];

export const COMPILATION_YOUTUBE_URL =
  'https://www.youtube.com/results?search_query=Miss+Universe+yelling+countries+introduction+compilation';

export interface SlideMeta {
  number: number;
  id: string;
  section: 'overview' | 'voyage' | 'program' | 'nations' | 'games';
  shortTitle: string;
  speakerNotes: string;
}

export const SLIDES: SlideMeta[] = [
  {
    number: 1,
    id: 'cover',
    section: 'overview',
    shortTitle: 'Cover',
    speakerNotes:
      'Welcome everyone to the Kick-Off 2027 Theme Proposal. Pause on the opening frame to let the maritime pavilion aesthetic settle before introducing “Setting Sail Across Asia: Unity in Diversity.”',
  },
  {
    number: 2,
    id: 'concept',
    section: 'overview',
    shortTitle: 'Theme Rationale',
    speakerNotes:
      'Explain why an Asian Expo elevates our annual Kick-Off: it turns a standard town hall into a memorable cultural journey where every department takes creative ownership.',
  },
  {
    number: 3,
    id: 'bridge',
    section: 'voyage',
    shortTitle: 'PH to Asia Bridge',
    speakerNotes:
      'Call back warmly to our previous Laro ng Lahi event celebrating Philippine heritage. Position 2027 as setting sail outward from our home archipelago across eight neighbor nations.',
  },
  {
    number: 4,
    id: 'program',
    section: 'program',
    shortTitle: 'Event Program',
    speakerNotes:
      'Walk leadership through the end-to-end run of show (~3 hours total). Highlight the balance between formal executive alignment in the first half and cultural celebration in the second.',
  },
  {
    number: 5,
    id: 'leadership',
    section: 'program',
    shortTitle: 'Address & Review',
    speakerNotes:
      'Remind stakeholders that Slide 5 maps the content slots for Pres. Sunver’s 2025 Achievements Address, the 2026 Year in Review, and our 2027 Forward Outlook.',
  },
  {
    number: 6,
    id: 'parade-format',
    section: 'nations',
    shortTitle: 'Parade Format',
    speakerNotes:
      'Explain the Miss Universe–inspired entrance format: one flagship representative delivers the line while teammates frame the stage. Reiterate respectful representation over caricature.',
  },
  {
    number: 7,
    id: 'intro-videos',
    section: 'nations',
    shortTitle: 'Intro Video Reel',
    speakerNotes:
      'Click any country card to play a voice shoutout preview, open real Miss Universe reference clips on YouTube, or load a downloaded MP4 clip for offline Kick-Off day playback.',
  },
  {
    number: 8,
    id: 'nations-gallery',
    section: 'nations',
    shortTitle: '8 Delegations',
    speakerNotes:
      'Click any country card on this gallery slide to jump straight into its dedicated costume and entrance spotlight slide during committee walkthroughs.',
  },
  ...NATIONS.map((n) => ({
    number: n.slideNumber,
    id: `nation-${n.id}`,
    section: 'nations' as const,
    shortTitle: n.country,
    speakerNotes: `Delegation ${n.order}: ${n.country} (${n.costumeName} / ${n.maleCostumeName}). ${n.speakerTip} Suggested music mood: ${n.musicCue}.`,
  })),
  {
    number: 17,
    id: 'games',
    section: 'games',
    shortTitle: 'Themed Games',
    speakerNotes:
      'Four theme-aligned games recreate the playful camaraderie of Laro ng Lahi while honoring Asian crafts and trade routes. Keep materials lightweight and stage-safe.',
  },
  {
    number: 18,
    id: 'suggested-games',
    section: 'games',
    shortTitle: '20 Suggested Games',
    speakerNotes:
      'Use this 20-game bank to swap in extra activities based on venue size, budget, and crowd energy. Every game pulls directly from one of our eight featured countries.',
  },
  {
    number: 19,
    id: 'awarding',
    section: 'games',
    shortTitle: 'Awarding',
    speakerNotes:
      'Outline how scores combine fairly across costume parade and games, ensuring both creative teams and athletic teams have clear paths to recognition.',
  },
  {
    number: 20,
    id: 'closing',
    section: 'games',
    shortTitle: 'Next Steps & Closing',
    speakerNotes:
      'Close with the committee action checklist and decision prompt: confirm the 8 team assignments, distribute costume briefs, and lock the rehearsal date.',
  },
];

export const NAV_SECTIONS = [
  { id: 'overview', label: 'Overview', slide: 1 },
  { id: 'voyage', label: 'Voyage', slide: 3 },
  { id: 'program', label: 'Program', slide: 4 },
  { id: 'nations', label: 'Nations', slide: 7 },
  { id: 'games', label: 'Games', slide: 17 },
] as const;
