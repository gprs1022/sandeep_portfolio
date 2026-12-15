export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  channelTag?: string;
  year: string;
  duration: string;
  fps: string;
  tags: string[];
  shortDescription: string;
  heroQuote: string;
  concept: string;
  characterDesign: {
    title: string;
    description: string;
    highlights: string[];
    image: string;
  };
  storyboard: {
    title: string;
    description: string;
    panels: { frame: string; note: string; image: string }[];
  };
  processSteps: {
    phase: string;
    title: string;
    description: string;
    visualType: 'sketch' | 'rough' | 'rig' | 'color' | 'final';
    image: string;
  }[];
  techniques: string[];
  videoUrl: string;
  posterImage: string;
  bannerGradient: string;
}

export interface CharacterItem {
  id: string;
  name: string;
  archetype: string;
  category: 'Folk' | 'Traditional' | 'Mythological' | 'Female' | 'Horror & Modern' | 'Experimental';
  tagline: string;
  description: string;
  lore: string;
  specs: {
    rigBones: string;
    keyPoses: string;
    turnaround: string;
  };
  image: string;
  accentColor: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  breakdown: string[];
  visualType: 'idea' | 'sketch' | 'character' | 'rig' | 'animate' | 'final';
  interactiveLabel: string;
}

export interface YoutubeVideo {
  id: string;
  youtubeId: string;
  channel: 'Toon Acharya' | 'Scary Crow';
  title: string;
  category: string;
  duration: string;
  views: string;
  published: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  embedUrl: string;
  badge?: string;
}

export interface InstagramPost {
  id: string;
  shortcode: string;
  kind: 'reel' | 'p';
  title: string;
  caption: string;
  date: string;
  url: string;
  embedUrl: string;
  category: string;
  image: string;
}

export interface ExperienceItem {
  role: string;
  alternateTitle: string;
  company: string;
  companyUrl: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export const PERSONAL_INFO = {
  name: 'Sandeep Singh',
  brandName: 'Toon Acharya',
  initials: 'TA',
  currentRole: 'Senior 2D Animator at Veyomint',
  company: 'Veyomint',
  companyUrl: 'https://www.linkedin.com/company/143920601/',
  roles: [
    'Senior 2D Animator at Veyomint',
    'Creator @ToonAcharya',
    'Creator @ScaryCrow-v8v',
    'Character Animator',
    'Visual Storyteller',
  ],
  headline: 'I bring stories to life, one frame at a time.',
  bioSummary:
    "I'm Sandeep Singh — Senior 2D Animator at Veyomint in Noida, creator of Toon Acharya (@ToonAcharya) and Scary Crow (@ScaryCrow-v8v), with 507K+ combined YouTube views across Indian moral, mythological, and horror animation.",
  longBio: [
    'I am a 2D Animator and visual storyteller currently working as Senior Animator at Veyomint in Noida, Uttar Pradesh. I focus on bringing characters, narratives, and ideas to life through expressive movement, clear staging, and thoughtful visual pacing.',
    'Alongside my studio work, I run two YouTube channels: Toon Acharya (@ToonAcharya) for Indian moral stories, folklore, and step-by-step Adobe Animate CC tutorials, and Scary Crow (@ScaryCrow-v8v) for spine-chilling 2D animated Hindi horror stories — surpassing 464K+ views with hits like Chalawa (456K+ views).',
    'Across YouTube, Instagram (@toonacharya), and Telegram, I share real character rigs, sitting & run cycles, hand pose guides, and live Q&A sessions to help aspiring animators grow.',
  ],
  email: 'sandeepsingh957528@gmail.com',
  phone: '+91 8815828455',
  whatsappNumber: '918815828455',
  whatsappUrl: 'https://wa.me/918815828455',
  linkedin: 'https://www.linkedin.com/in/sandeep-singh-3a7297456/',
  instagram: 'https://www.instagram.com/toonacharya/',
  telegram: 'https://t.me/Toonacharya',
  youtube: 'https://www.youtube.com/channel/UC5hKj1j7CC6n9o6O9BVeGZw',
  youtubeHandle: '@ToonAcharya',
  scaryCrowYoutube: 'https://www.youtube.com/@ScaryCrow-v8v',
  scaryCrowHandle: '@ScaryCrow-v8v',
  location: 'Noida, Uttar Pradesh, India',
  showreelUrl: 'https://www.youtube-nocookie.com/embed/YfWSIVbwI0M?autoplay=1&rel=0',
  portraitImage: '/images/sandeep-profile.jpg',
  studioImage: '/images/sandeep-studio.png',
  heroBannerImage: '/images/toon-acharya-hero.jpg',
  stats: {
    totalViews: '507K+',
    totalSubscribers: '1,129+',
    totalVideos: '120+',
    youtubeSubscribers: '556+',
    youtubeVideos: '113+',
    youtubeViews: '43.4K+',
    scaryCrowSubscribers: '573+',
    scaryCrowVideos: '7',
    scaryCrowViews: '464.4K+',
    instagramPosts: '65',
    instagramFollowers: '39+',
  },
  currentYear: 2026,
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    role: 'Senior Animator',
    alternateTitle: '2D Animator',
    company: 'Veyomint',
    companyUrl: 'https://www.linkedin.com/company/143920601/',
    period: 'Dec 2025 – Present',
    location: 'Noida, Uttar Pradesh, India',
    highlights: [
      'Create expressive 2D character animations, body mechanics, and lip-sync sequences that bring stories and characters to life.',
      'Translate scripts and creative briefs into storyboards, animatics, and polished scene layouts.',
      'Design and prepare character assets, poses, and motion graphics elements for smooth animation workflows.',
      'Maintain visual consistency, timing, pacing, and frame-by-frame polish across animated scenes.',
      'Collaborate with creative team members to refine visual storytelling and deliver engaging animated content.',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'Government Autonomous College, Satna',
    degree: 'Bachelor of Commerce (B.Com), Commerce',
    period: 'Graduate Degree',
  },
  {
    institution: 'Government School, Aabair, Satna',
    degree: '12th / Higher Secondary',
    period: 'Higher Secondary',
  },
  {
    institution: 'Naveen Saraswati School',
    degree: '10th / Secondary',
    period: 'Secondary School',
  },
];

export const LINKEDIN_SKILLS: string[] = [
  '2D Animation',
  'Character Animation',
  'Character Design',
  'Lip Sync',
  'Storyboarding',
  'Visual Storytelling',
  'Animation Production',
  'Motion Graphics',
  'Traditional Animation',
  'Video Editing',
  'Computer Animation',
  '3D Animation',
  'Realistic Animation',
  'Adobe Animate CC',
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'scary-crow-chalawa',
    number: '01',
    title: 'छलावा, काला चक्र & काले तंत्र में कैद रेडियो',
    subtitle: 'Scary Crow (@ScaryCrow-v8v) • 464K+ Channel Views',
    category: 'Horror & Suspense',
    channelTag: '@ScaryCrow-v8v',
    year: '2026',
    duration: '34:07',
    fps: '24 fps',
    tags: ['Scary Crow', '456K+ Views', 'Horror Animation', 'Atmospheric Lighting'],
    shortDescription:
      'Flagship 2D animated Hindi horror anthology on @ScaryCrow-v8v — led by Chalawa (456K+ views), Dukaan Ki Aakhri Raat (5.4K+ views), Kaala Chakra, and Kaale Tantra Mein Kaid Radio.',
    heroQuote:
      'Suspense lives in shadows, trembling hands, flickering diyas, and the eerie silence just before a ghost speaks.',
    concept:
      'Produced as long-form 18+ mature Hindi horror episodes and vertical hook Shorts, pairing haunting night environments, glowing cursed objects (radios & amulets), and intense tantrik/village character acting.',
    characterDesign: {
      title: 'Tantrik Mystic, Investigators & Haunted Cast',
      description:
        'A versatile suspense cast featuring the intense Tilak-clad Tantrik mystic, police inspector, investigative reporter, narrator, and terrified villagers designed for dramatic chiaroscuro lighting.',
      highlights: [
        'Dramatic horror rim-lighting & glowing eye/amulet overlays',
        'Custom suspense cast (Tantrik, Inspector, Reporter, Villagers)',
        'Cursed radio & haunted chakra prop animations',
        '464,409+ verified views across 7 episodes on @ScaryCrow-v8v',
      ],
      image: '/images/characters/char-tantrik.png',
    },
    storyboard: {
      title: 'Scary Crow Episode Key Art & Beats',
      description:
        'High-tension thumbnail compositions and haunting scene moments from Kaala Chakra, Kaale Tantra Mein Kaid Radio, and Chalawa.',
      panels: [
        {
          frame: '01 - Kaala Chakra',
          note: 'Cursed spinning amulet trapping an unsuspecting villager',
          image: '/images/projects/scary-kaala-chakra.png',
        },
        {
          frame: '02 - Kaale Tantra Radio',
          note: 'Possessed vintage radio glowing crimson in midnight room',
          image: '/images/projects/scary-kaala-tantra-radio.png',
        },
        {
          frame: '03 - Trapped Voices',
          note: 'High-stakes confrontation smashing the cursed radio',
          image: '/images/projects/scary-trapped-voices.png',
        },
        {
          frame: '04 - 5 Chalawa Shorts',
          note: 'Vertical 9:16 horror hook cuts adapted from 456K-view Chalawa',
          image: '/images/projects/chalawa-shorts-grid.jpg',
        },
      ],
    },
    processSteps: [
      {
        phase: 'Step 01',
        title: 'Horror Cast Sheets',
        description: 'Designing the Tantrik, villagers, and police officers with consistent dark palettes.',
        visualType: 'sketch',
        image: '/images/characters/char-tantrik.png',
      },
      {
        phase: 'Step 02',
        title: 'Haunted Room & Village BG',
        description: 'Layering moonlit chandni alleys, cracked plaster walls, and flickering diya pools.',
        visualType: 'color',
        image: '/images/projects/choukhat-village-night.png',
      },
      {
        phase: 'Step 03',
        title: 'Supernatural VFX Pass',
        description: 'Animating crimson radio dials, spirit silhouettes, and trembling horror holds.',
        visualType: 'rig',
        image: '/images/projects/scary-kaala-saaya.png',
      },
      {
        phase: 'Step 04',
        title: 'Key Art & Episode Master',
        description: 'Packaging dramatic horror thumbnails and 30+ minute stereo sound-mixed films.',
        visualType: 'final',
        image: '/images/projects/scary-kaala-chakra.png',
      },
    ],
    techniques: [
      'Horror Pacing & Suspense',
      'Chiaroscuro 2D Lighting',
      'Glowing Curse VFX',
      'Character Acting',
      'Long-Form Sound Design',
    ],
    videoUrl: 'https://www.youtube-nocookie.com/embed/YfWSIVbwI0M?rel=0',
    posterImage: '/images/projects/scary-kaala-chakra.png',
    bannerGradient: 'from-[#e11d48]/25 via-[#181614] to-[#0a0908]',
  },
  {
    id: 'rahasyamayi-lakadhara',
    number: '02',
    title: 'रहस्यमयी लकड़हारा — पिछले जन्म का कर्ज',
    subtitle: 'Toon Acharya (@ToonAcharya) • 5-Part Moral Series & Breakdown',
    category: 'Indian Storytelling',
    channelTag: '@ToonAcharya',
    year: '2026',
    duration: '4:43',
    fps: '24 fps',
    tags: ['Adobe Animate CC', 'Hindi Moral Story', 'Character Rigging', 'Lip-Sync'],
    shortDescription:
      'Flagship Indian moral story on @ToonAcharya (4.1K+ story views & 5.3K+ scene breakdown views), following a humble woodcutter confronting mystery and past-life karma.',
    heroQuote:
      'Every village fable carries timeless emotion — our job is to let every blink, posture, and pause speak in Hindi.',
    concept:
      'Developed both as an atmospheric Hindi animated story and a multi-part educational case study on @ToonAcharya. Built using reusable Adobe Animate CC symbol hierarchies, layered parallax forest scenes, and expressive hand-pose transitions.',
    characterDesign: {
      title: 'Mohan Kisan & Village Archetypes',
      description:
        'Grounded Indian villager proportions with sun-tanned palette, rolled cotton sleeves, shoulder gamcha, and expressive brow/mustache silhouettes designed for clear 3/4 dialogue acting.',
      highlights: [
        'Modular front, 3/4, and side-view Adobe Animate symbols',
        '12+ conversational hand pose swaps for natural Hindi acting',
        'Dedicated sitting, walking, and 8-frame run cycle libraries',
        'Consistent costume palettes across all 5 story episodes',
      ],
      image: '/images/characters/char-kisan.png',
    },
    storyboard: {
      title: 'Forest Story Beats & Staging',
      description:
        'Key narrative moments from the haunted lakeside encounter, mystical forest warnings, and dramatic climax.',
      panels: [
        {
          frame: '01 - Mystical Encounter',
          note: 'Glowing forest flora and golden bird warning near the lake',
          image: '/images/projects/jadui-beej.jpg',
        },
        {
          frame: '02 - Ghostly Memory',
          note: 'Atmospheric riverbank dialogue with translucent spirit reveal',
          image: '/images/projects/pond-ghost-scene.jpg',
        },
        {
          frame: '03 - Blue Bird Omen',
          note: 'Tilasmi forest clearing with layered foliage depth',
          image: '/images/projects/tilasmi-mayna.png',
        },
        {
          frame: '04 - Hand Pose Acting',
          note: '12-pose conversational hand library mapped to dialogue beats',
          image: '/images/characters/char-hand-poses.png',
        },
      ],
    },
    processSteps: [
      {
        phase: 'Step 01',
        title: 'Character Pose Sheet',
        description: 'Standing and cross-legged sitting model sheets rigged in Adobe Animate CC.',
        visualType: 'rough',
        image: '/images/characters/char-villager-poses.png',
      },
      {
        phase: 'Step 02',
        title: '8-Frame Run Cycle',
        description: 'Calibrated weight shift, arm swing, and dhoti fold follow-through.',
        visualType: 'sketch',
        image: '/images/characters/char-run-cycle.png',
      },
      {
        phase: 'Step 03',
        title: 'Conversational Hands',
        description: 'Expressive gesture library swapped on beat changes during dialogue.',
        visualType: 'rig',
        image: '/images/characters/char-hand-poses.png',
      },
      {
        phase: 'Step 04',
        title: 'Final Scene Master',
        description: 'Multi-layer forest background, glow effects, and synced Hindi narration.',
        visualType: 'final',
        image: '/images/projects/jadui-beej.jpg',
      },
    ],
    techniques: [
      'Adobe Animate CC',
      'Character Rigging',
      'Phonetic Hindi Lip-Sync',
      'Run & Walk Cycles',
      'Multiplane Forest BG',
    ],
    videoUrl: 'https://www.youtube-nocookie.com/embed/tS38Fz0OXXo?rel=0',
    posterImage: '/images/projects/jadui-beej.jpg',
    bannerGradient: 'from-[#ff6b35]/20 via-[#181614] to-[#0a0908]',
  },
  {
    id: 'raja-ka-bhram',
    number: '03',
    title: 'राजा का भ्रम — विधि का विधान',
    subtitle: 'Royal Mythological Drama & 4-Pose Sadhu Production',
    category: 'Character Animation',
    channelTag: '@ToonAcharya',
    year: '2026',
    duration: '1:10:00',
    fps: '24 fps',
    tags: ['Royal Character Design', 'Magic VFX', 'Storyboarding', '2D Compositing'],
    shortDescription:
      'A gripping mythological saga exploring fate, karma, and a king’s pride — combining ornate royal character design, 4-pose Rishi turnarounds, and hand-animated energy FX.',
    heroQuote:
      'Can a king rewrite his destiny? Visual contrast between royal gold and eerie shadow sets the emotional stakes.',
    concept:
      'Designed to elevate traditional Indian cartoon storytelling with dramatic thumbnail composition, rich costume detailing (crowns, dhotis, sadhu rudraksha), and hand-animated energy sparks.',
    characterDesign: {
      title: '4-Pose Acharya Sadhu Turnaround Sheet',
      description:
        'Full production model sheet featuring cross-legged meditation, seated dialogue, standing idle, and gesturing poses with consistent saffron dhoti, rudraksha mala, and tilak.',
      highlights: [
        '4-pose seated & standing Sadhu production turnaround',
        'Layered royal crown, angavastram, and beard expressions',
        'Energy spark & glowing sword FX overlays',
        'High-contrast YouTube packaging & key art',
      ],
      image: '/images/characters/char-sadhu-4pose.png',
    },
    storyboard: {
      title: 'Destiny & Confrontation Beats',
      description:
        'Key narrative moments from the king’s dilemma to the banyan clearing ritual.',
      panels: [
        {
          frame: '01 - Key Art Reveal',
          note: 'Destiny, Karma & Fate visual hook with glowing parrot',
          image: '/images/projects/vidhi-ka-vidhan.png',
        },
        {
          frame: '02 - Sage Ritual',
          note: 'Confrontation beside the sacred fire and temple backdrop',
          image: '/images/projects/vidhi-sadhu-king.png',
        },
        {
          frame: '03 - Sword & Magic FX',
          note: 'Energy arc connecting the talking parrot and royal minister',
          image: '/images/projects/raja-parrot-scene.jpg',
        },
        {
          frame: '04 - Royal Confrontation',
          note: 'King confronting demon illusion and destiny trial',
          image: '/images/projects/raja-ka-bhram.png',
        },
      ],
    },
    processSteps: [
      {
        phase: 'Phase 01',
        title: '4-Pose Sadhu Sheet',
        description: 'Defining seated, blessing, standing, and dialogue poses for consistent acting.',
        visualType: 'sketch',
        image: '/images/characters/char-sadhu-4pose.png',
      },
      {
        phase: 'Phase 02',
        title: 'Banyan Stage Blocking',
        description: 'Positioning foreground, midground, and depth-scaled characters.',
        visualType: 'rough',
        image: '/images/projects/raja-forest-scene.jpg',
      },
      {
        phase: 'Phase 03',
        title: 'Magic & Sword FX',
        description: 'Adding glowing aura particles, lightning arcs, and weapon trails.',
        visualType: 'color',
        image: '/images/projects/raja-parrot-scene.jpg',
      },
      {
        phase: 'Phase 04',
        title: 'Thumbnail & Master Comp',
        description: 'Final cinematic color grade and high-CTR Hindi story packaging.',
        visualType: 'final',
        image: '/images/projects/vidhi-ka-vidhan.png',
      },
    ],
    techniques: [
      'Mythological Character Art',
      '2D Magic & Glow FX',
      'Multi-Character Staging',
      'Cinematic Key Art',
      'Dramatic Pacing',
    ],
    videoUrl: 'https://www.youtube-nocookie.com/embed/OkMJzjnFtuQ?rel=0',
    posterImage: '/images/projects/vidhi-ka-vidhan.png',
    bannerGradient: 'from-[#e5a93b]/20 via-[#181614] to-[#0a0908]',
  },
  {
    id: 'garib-ki-barish',
    number: '04',
    title: 'गरीब पाव भाजी वाला & गाँव की बारिश',
    subtitle: 'Street Food Carts, Monsoon Village Life & Multi-Pose Acting',
    category: 'Animation Process',
    channelTag: '@ToonAcharya',
    year: '2026',
    duration: '23:00',
    fps: '24 fps',
    tags: ['Indian Street BG', 'Weather FX', 'Saree Poses', 'Day-to-Night Lighting'],
    shortDescription:
      'Heartfelt rural and street-food Indian stories capturing bustling Pav Bhaji carts, roadside tea stalls, rainstorms, and sunlit rooftops — powered by custom 2D FX and multi-pose sheets.',
    heroQuote:
      'Familiar Indian streets, sizzling carts, and monsoon clouds become unforgettable when every gesture feels lived-in.',
    concept:
      'Built from dozens of hand-crafted Adobe Animate `.fla` scene setups and custom digital backgrounds covering bustling food carts, bus stops, terrace patios, and rainstorm transitions.',
    characterDesign: {
      title: 'Kaveri — Saffron Saree Multi-Pose Sheet',
      description:
        'Detailed Indian female character sheet engineered with standing, seated side-angle, and back-view sitting poses for natural village veranda and courtyard storytelling.',
      highlights: [
        'Standing, front-sitting, and back-sitting saree poses',
        'Layered green blouse and marigold-bordered pleats',
        'Street cart props, steam, rain splash & firelight integration',
        'Custom painted terrace, bus stop & village alley backgrounds',
      ],
      image: '/images/characters/char-heroine-saree.png',
    },
    storyboard: {
      title: 'Environments & Weather Beats',
      description:
        'Environmental storytelling across bustling street food carts, monsoon bus stops, and sunlit rooftops.',
      panels: [
        {
          frame: '01 - Village Pav Bhaji Cart',
          note: 'Lively rural food cart scene with steaming tawa and customers',
          image: '/images/projects/garib-pav-bhaji.png',
        },
        {
          frame: '02 - City Evening Stall',
          note: 'Warm lantern-lit street food atmosphere in Mumbai-inspired setting',
          image: '/images/projects/garib-pav-bhaji-city.png',
        },
        {
          frame: '03 - Tea Shop in Rain',
          note: 'Bus stop & roadside tea shop with animated rain splashes',
          image: '/images/projects/garib-ki-barish.png',
        },
        {
          frame: '04 - Sunlit Terrace BG',
          note: 'Warm painted rooftop pergola & terracotta patio background plate',
          image: '/images/projects/terrace-bg.png',
        },
      ],
    },
    processSteps: [
      {
        phase: 'Step 01',
        title: 'Saree Pose Turnaround',
        description: 'Creating clean sitting and standing references for seamless scene cuts.',
        visualType: 'rough',
        image: '/images/characters/char-heroine-saree.png',
      },
      {
        phase: 'Step 02',
        title: 'Custom BG Painting',
        description: 'Designing sunlit terraces, street stalls, and cottages for multiplane scenes.',
        visualType: 'rig',
        image: '/images/projects/terrace-bg.png',
      },
      {
        phase: 'Step 03',
        title: '2D Rain & Steam FX',
        description: 'Animating slanted rain streaks, cooking steam, and ground splash loops.',
        visualType: 'sketch',
        image: '/images/projects/thand-mein-barish.png',
      },
      {
        phase: 'Step 04',
        title: 'Street Story Packaging',
        description: 'Expressive multi-character thumbnail and synced Hindi episode export.',
        visualType: 'final',
        image: '/images/projects/garib-pav-bhaji.png',
      },
    ],
    techniques: [
      '2D Rain & Steam FX',
      'Day-to-Night Transitions',
      'Female Sitting Pose Rig',
      'Indian Street Environments',
      'Prop Interaction',
    ],
    videoUrl: 'https://www.youtube-nocookie.com/embed/JcdTvEp4GPY?rel=0',
    posterImage: '/images/projects/garib-pav-bhaji.png',
    bannerGradient: 'from-[#0284c7]/20 via-[#181614] to-[#0a0908]',
  },
  {
    id: 'premanand-shorts-and-cutout',
    number: '05',
    title: 'प्रेमानंद जी 2D & StoryCutout Studio',
    subtitle: 'Devotional 2D Shorts, Puppet Rigs & Automated Hindi Lip-Sync',
    category: 'Experimental Animation',
    channelTag: '@ToonAcharya',
    year: '2026',
    duration: '8:58',
    fps: '30 fps',
    tags: ['Premanand Ji 2D', 'Shorts & Reels', 'StoryCutout Studio', 'Phonetic Lip-Sync'],
    shortDescription:
      'Vertical 9:16 Reels/Shorts and automated puppet studio productions combining devotional storytelling, articulated cutout rigs, and frame-accurate Hindi captions.',
    heroQuote:
      'Fusing traditional 2D storytelling discipline with custom puppet rigs and rapid vertical Shorts workflows.',
    concept:
      'Built across Toon Acharya’s Premanand Ji Maharaj 2D Shorts tutorials and local puppet pipelines (Antigravity Puppet Studio & StoryCutout Studio) for fast episodic storytelling.',
    characterDesign: {
      title: 'Spiritual & Cutout Character Rigs',
      description:
        'Clean expressive silhouettes engineered for both Adobe Animate vertical Reels and deterministic multi-part puppet rendering.',
      highlights: [
        'Devotional & youth character designs with tilak & clean linework',
        'Separated body-part cutout rigs with blink & mouth visemes',
        '8K moonlit village & forest environment plates',
        'Vertical 9:16 framing built for Instagram Reels & YouTube Shorts',
      ],
      image: '/images/characters/char-spiritual-youth.jpg',
    },
    storyboard: {
      title: 'Shorts & Cutout Production Stills',
      description:
        'From devotional banyan scenes to StoryCutout QA boards and 8K haunted forests.',
      panels: [
        {
          frame: '01 - Banyan Satsang',
          note: 'Glowing mandala halo & campfire scene from Premanand Ji 2D tutorial',
          image: '/images/projects/premanand-scene.jpg',
        },
        {
          frame: '02 - Neeli Roshni QA',
          note: 'Full multi-scene StoryCutout render overview with Hindi captions',
          image: '/images/projects/neeli-roshni-overview.jpg',
        },
        {
          frame: '03 - Chandanpur Night',
          note: 'Moonlit Indian village backdrop for Choukhat Ke Us Paar',
          image: '/images/projects/choukhat-village-night.png',
        },
        {
          frame: '04 - 8K Forest Pack',
          note: 'Misty nocturnal jungle environment plates for suspense beats',
          image: '/images/projects/horror-forest-grid.jpg',
        },
      ],
    },
    processSteps: [
      {
        phase: 'Step 01',
        title: 'Devotional Scene Staging',
        description: 'Setting warm halo lighting, campfire glow, and attentive child acting.',
        visualType: 'color',
        image: '/images/projects/premanand-scene.jpg',
      },
      {
        phase: 'Step 02',
        title: 'Cutout Rigging',
        description: 'Mapping separated torso, head, limbs, and Hindi phoneme mouth shapes.',
        visualType: 'rig',
        image: '/images/characters/char-madhav.png',
      },
      {
        phase: 'Step 03',
        title: 'Timeline & QA Review',
        description: 'Frame-by-frame motion inspection, subtitle burn-in, and camera zoom.',
        visualType: 'sketch',
        image: '/images/projects/neeli-roshni-overview.jpg',
      },
      {
        phase: 'Step 04',
        title: '9:16 Reels & Shorts',
        description: 'Packaging crisp vertical hooks for YouTube Shorts and Instagram Reels.',
        visualType: 'final',
        image: '/images/projects/chalawa-shorts-grid.jpg',
      },
    ],
    techniques: [
      'Vertical 9:16 Shorts',
      'Cutout Puppet Systems',
      '8K Environment Art',
      'Automated Lip-Sync QA',
      'Hindi Caption Design',
    ],
    videoUrl: 'https://www.youtube-nocookie.com/embed/DFtDGKD61lM?rel=0',
    posterImage: '/images/projects/premanand-scene.jpg',
    bannerGradient: 'from-[#f59e0b]/20 via-[#181614] to-[#0a0908]',
  },
];

export const CHARACTERS_GALLERY: CharacterItem[] = [
  {
    id: 'char-tantrik',
    name: 'Tantrik Mystic',
    archetype: 'Horror & Supernatural Antagonist',
    category: 'Horror & Modern',
    tagline: 'Piercing gaze, rudraksha mala, and dark occult tension.',
    description:
      'Signature horror character portrait from Scary Crow productions featuring kohl-rimmed eyes, crimson vertical tilak, curled mustache, and rudraksha beads.',
    lore: 'Central figure in Kaala Chakra and Kaale Tantra Mein Kaid Radio on @ScaryCrow-v8v.',
    specs: {
      rigBones: 'Facial Expression Rig',
      keyPoses: 'Close-Up & 3/4 Horror',
      turnaround: 'Portrait & Half-Body',
    },
    image: '/images/characters/char-tantrik.png',
    accentColor: '#e11d48',
  },
  {
    id: 'char-sadhu-4pose',
    name: 'Acharya Rishi — 4-Pose Sheet',
    archetype: 'The Wandering Sage',
    category: 'Mythological',
    tagline: 'Full seated meditation, dialogue, standing, and blessing turnarounds.',
    description:
      'Complete 4-pose production model sheet with saffron-gold dhoti, rudraksha beads, jata top-knot, and sandalwood tilak for seamless scene switching.',
    lore: 'Engineered for mythological episodes and Vidhi Ka Vidhan storytelling.',
    specs: {
      rigBones: '4-Pose Production Sheet',
      keyPoses: 'Meditate, Talk, Idle, Bless',
      turnaround: 'Seated & Standing 3/4',
    },
    image: '/images/characters/char-sadhu-4pose.png',
    accentColor: '#f59e0b',
  },
  {
    id: 'char-reporter',
    name: 'Ananya — Investigative Reporter',
    archetype: 'Modern Urban Protagonist',
    category: 'Horror & Modern',
    tagline: 'Sharp, fearless, and ready to uncover hidden mysteries.',
    description:
      'Contemporary 2D character design in a crimson trench coat, dark trousers, and satchel bag — built for urban thrillers and modern mystery narratives.',
    lore: 'Designed for Scary Crow & modern investigative story arcs.',
    specs: {
      rigBones: 'Full-Body Coat & Satchel',
      keyPoses: 'Walk, Investigate & Talk',
      turnaround: '3/4 Full Figure',
    },
    image: '/images/characters/char-reporter.png',
    accentColor: '#dc2626',
  },
  {
    id: 'char-inspector',
    name: 'Inspector Vikram',
    archetype: 'Law & Investigation Lead',
    category: 'Horror & Modern',
    tagline: 'Disciplined khaki uniform, resolute jaw, and steady command.',
    description:
      'Detailed Indian police inspector character design with peaked cap, shoulder stars, lanyard, and authoritative posture for crime & horror investigations.',
    lore: 'Supports dramatic interrogation and mystery-resolution scenes in Hindi animated thrillers.',
    specs: {
      rigBones: 'Full Uniform Cutout Rig',
      keyPoses: 'Command, Point & Walk',
      turnaround: '3/4 Hero View',
    },
    image: '/images/characters/char-inspector.png',
    accentColor: '#d97706',
  },
  {
    id: 'char-narrator',
    name: 'Katha Narrator',
    archetype: 'Modern Story Host',
    category: 'Horror & Modern',
    tagline: 'Cool, confident voice guiding the audience through every twist.',
    description:
      'Stylized modern narrator in olive polo, khaki chinos, and dark shades — crafted for story intros, hooks, and modern drama episodes.',
    lore: 'Bridges modern Indian storytelling with crisp vector linework.',
    specs: {
      rigBones: 'Full Limb IK Rig',
      keyPoses: 'Intro, Point & Idle',
      turnaround: '3/4 Standing',
    },
    image: '/images/characters/char-narrator.png',
    accentColor: '#10b981',
  },
  {
    id: 'char-kaveri-saree',
    name: 'Kaveri — Saree Pose Sheet',
    archetype: 'Multi-Pose Heroine Study',
    category: 'Female',
    tagline: 'Standing, front-sitting, and back-angle cuts on one model sheet.',
    description:
      'Full 3-pose character sheet in marigold-saffron saree and deep green blouse, created for Adobe Animate CC sitting-pose tutorials and moral dramas.',
    lore: 'Featured in Toon Acharya’s popular sitting-pose animation guides.',
    specs: {
      rigBones: '3-Angle Pose Library',
      keyPoses: 'Stand, Front Sit & Back Sit',
      turnaround: 'Front, 3/4 & Back',
    },
    image: '/images/characters/char-heroine-saree.png',
    accentColor: '#ff6b35',
  },
  {
    id: 'char-maroon-sari',
    name: 'Savita — Maroon Saree',
    archetype: 'Village Mother & Homemaker',
    category: 'Female',
    tagline: 'Graceful everyday realism in warm traditional folds.',
    description:
      'Clean vector female character in deep maroon saree, mustard blouse, silver jhumkas, and braided hair — built for family and emotional scenes.',
    lore: 'Core cast archetype across Toon Acharya family and village stories.',
    specs: {
      rigBones: 'Saree Drape & Hair Rig',
      keyPoses: 'Dialogue, Sit & Care',
      turnaround: '3/4 Full Figure',
    },
    image: '/images/characters/char-maroon-sari.png',
    accentColor: '#be123c',
  },
  {
    id: 'char-green-salwar',
    name: 'Meera — Green Salwar',
    archetype: 'Young Village / Town Lead',
    category: 'Female',
    tagline: 'Expressive posture, braided hair, and natural dupatta drape.',
    description:
      'Versatile young female character wearing an olive-green kurta and dark salwar kameez, engineered for fluid walk cycles and dialogue acting.',
    lore: 'Used across modern village dramas and suspense shorts.',
    specs: {
      rigBones: 'Dupatta & Braid Rig',
      keyPoses: 'Walk, React & Converse',
      turnaround: '3/4 Standing',
    },
    image: '/images/characters/char-green-salwar.png',
    accentColor: '#65a30d',
  },
  {
    id: 'char-mohan-kisan',
    name: 'Mohan Kisan',
    archetype: 'The Honest Village Farmer',
    category: 'Traditional',
    tagline: 'Hardworking, humble, and rooted in Indian soil.',
    description:
      'Signature rural protagonist featuring a weathered cotton kurta with stitched patches, red-checkered shoulder gamcha, and folded dhoti.',
    lore: 'Lead character across Toon Acharya moral stories and village fables.',
    specs: {
      rigBones: 'Adobe Animate Symbol Rig',
      keyPoses: '18+ Dialogue & Sitting',
      turnaround: 'Front, 3/4 & Side',
    },
    image: '/images/characters/char-kisan.png',
    accentColor: '#ff6b35',
  },
  {
    id: 'char-mukhiya',
    name: 'Sarpanch Mukhiya',
    archetype: 'The Village Authority',
    category: 'Traditional',
    tagline: 'Commanding presence wrapped in heritage attire.',
    description:
      'Regal village elder wearing a crimson-gold striped pagdi, embroidered ivory kurta, plaid angavastram shawl, and bold curved mustache.',
    lore: 'Represents panchayat wisdom and proud landowners in classic Indian folk dramas.',
    specs: {
      rigBones: 'Layered Turban & Shawl',
      keyPoses: '16 Authority Gestures',
      turnaround: '3/4 Hero & Profile',
    },
    image: '/images/characters/char-mukhiya.png',
    accentColor: '#e5a93b',
  },
  {
    id: 'char-purple-turban',
    name: 'Ramu Kaka',
    archetype: 'Senior Village Elder',
    category: 'Folk',
    tagline: 'Wise eyes, violet pagdi, and decades of village stories.',
    description:
      'Detailed elder villager in charcoal kurta, crisp white dhoti, and deep purple turban — ready for panchayat and chaupal dialogue scenes.',
    lore: 'Key supporting elder in village moral and mystery episodes.',
    specs: {
      rigBones: 'Head & Mustache Rig',
      keyPoses: '14 Storytelling Poses',
      turnaround: '3/4 Standing',
    },
    image: '/images/characters/char-purple-turban.png',
    accentColor: '#9333ea',
  },
  {
    id: 'char-run-cycle',
    name: '8-Frame Run Cycle',
    archetype: 'Locomotion & Timing Study',
    category: 'Experimental',
    tagline: 'Contact, down, pass, and airborne frames calibrated at 24fps.',
    description:
      'Complete 8-frame cartoon run-cycle sprite sheet demonstrating overlapping dhoti folds, gamcha drag, and crisp silhouette readability.',
    lore: 'Used in Toon Acharya’s Run Effect Animation tutorial and Shorts series (#day50).',
    specs: {
      rigBones: '8-Frame Cycle Loop',
      keyPoses: 'Contact / Pass / Peak',
      turnaround: 'Profile Locomotion',
    },
    image: '/images/characters/char-run-cycle.png',
    accentColor: '#f59e0b',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'IDEA',
    subtitle: 'Script, Moral Arc & Horror Hooks',
    tagline: 'Finding the emotional or suspense hook before drawing a single frame.',
    description:
      'Every project begins with story beats — whether a 34-minute Hindi horror episode on @ScaryCrow-v8v, a moral fable on @ToonAcharya, or a studio brief at Veyomint.',
    breakdown: [
      'Story premise, suspense twists & moral resolution',
      'Indian cultural research & village/horror references',
      'High-contrast thumbnail key art planning',
      'Voiceover script & dialogue timing cues',
    ],
    visualType: 'idea',
    interactiveLabel: 'Concept & Thumbnail Key Art',
  },
  {
    step: '02',
    title: 'SKETCH',
    subtitle: 'Storyboarding & Line of Action',
    tagline: 'Translating written scripts into clear camera framing and staging.',
    description:
      'Blocking key storyboards and scene layouts in Adobe Animate CC. Defining camera focal depth, character eye-lines, and dramatic silhouettes before clean-up begins.',
    breakdown: [
      'Thumbnail storyboards for silhouette clarity',
      'Line of action & conversational blocking',
      'Exposure sheet timing & hold calibration',
      'Foreground, midground & sky layer separation',
    ],
    visualType: 'sketch',
    interactiveLabel: 'Storyboard Blocking',
  },
  {
    step: '03',
    title: 'CHARACTER',
    subtitle: 'Multi-Pose Sheets & Turnarounds',
    tagline: 'Engineering appeal, attire accuracy, and pose flexibility.',
    description:
      'Preparing clean character assets across standing, sitting, meditating, and back-view variants so every shot stays 100% on-model.',
    breakdown: [
      '4-pose Sadhu & 3-angle Saree turnaround sheets',
      'Authentic Indian attire (saree, dhoti, pagdi, uniform)',
      '12+ conversational hand-pose symbol swaps',
      'Consistent color palettes & crisp ink outlines',
    ],
    visualType: 'character',
    interactiveLabel: 'Multi-Pose Model Sheet',
  },
  {
    step: '04',
    title: 'RIG',
    subtitle: 'Adobe Animate Symbols & Cutout Hierarchy',
    tagline: 'Building flexible puppets ready for fast episodic production.',
    description:
      'Organizing nested graphic symbols, pivot points, and cutout hierarchies in Adobe Animate CC so arms, hands, blinks, and cloth react cleanly without breaking anatomy.',
    breakdown: [
      'Pivot-calibrated limb & torso symbol hierarchy',
      'Eye blink, brow, and expression switch layers',
      'Prop attachment points (lanterns, radios, amulets)',
      '8-frame walk & run cycle reusable assets',
    ],
    visualType: 'rig',
    interactiveLabel: 'Animate CC Symbol Rig',
  },
  {
    step: '05',
    title: 'ANIMATE',
    subtitle: 'Acting, Cycles & Hindi Phonetic Lip-Sync',
    tagline: 'Infusing weight, hand acting, and dialogue timing into every frame.',
    description:
      'Animating body mechanics, hand poses during conversations, run cycles, and precise mouth visemes scrubbed directly against Hindi and English audio tracks.',
    breakdown: [
      'Dialogue lip-sync mouth movement calibration',
      'Conversational hand gestures & head tilts',
      'Run cycles, sitting transitions & smear timing',
      'Subtle blink rhythm & breathing micro-motion',
    ],
    visualType: 'animate',
    interactiveLabel: 'Run Cycle & Hand Acting',
  },
  {
    step: '06',
    title: 'FINAL',
    subtitle: 'Lighting, VFX & Multi-Channel Master',
    tagline: 'Polishing scenes with atmosphere, sound, and cinematic finish.',
    description:
      'Layering rain splashes, fire glow, magic sparks, haunted crimson lighting, Hindi subtitles, and stereo audio mixes for crisp YouTube and Instagram Reels exports.',
    breakdown: [
      'Day-to-night sky & horror rim-light transitions',
      'Rain droplets, firelight & haunted glow FX',
      'Synced narration, SFX & background score',
      'YouTube 16:9 & Reels/Shorts 9:16 master exports',
    ],
    visualType: 'final',
    interactiveLabel: 'Final Composited Master',
  },
];

export const YOUTUBE_VIDEOS: YoutubeVideo[] = [
  {
    id: 'scary-chalawa',
    youtubeId: 'YfWSIVbwI0M',
    channel: 'Scary Crow',
    title: 'छलावा | Chalawa | Horror Story | Scary Crow | 18+ Adult Horror Story',
    category: 'Horror Film',
    duration: '34:07',
    views: '456K views',
    published: '2 months ago',
    description:
      'Viral flagship Hindi horror story on @ScaryCrow-v8v with 456,000+ views — suspenseful village storytelling, eerie atmosphere, and 2D character acting.',
    thumbnail: '/images/projects/chalawa-shorts-grid.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=YfWSIVbwI0M',
    embedUrl: 'https://www.youtube-nocookie.com/embed/YfWSIVbwI0M?rel=0',
    badge: '456K+ Views • Viral Hit',
  },
  {
    id: 'scary-dukaan',
    youtubeId: '0WdWz3bkcSU',
    channel: 'Scary Crow',
    title: 'दुकान की आखिरी रात | Hindi Horror Stories | Village Horror Story',
    category: 'Horror Film',
    duration: '11:53',
    views: '5.4K views',
    published: '8 days ago',
    description:
      'Chilling late-night village shop encounter featuring tense dialogue staging, eerie lighting, and suspenseful sound design.',
    thumbnail: '/images/projects/choukhat-village-night.png',
    videoUrl: 'https://www.youtube.com/watch?v=0WdWz3bkcSU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/0WdWz3bkcSU?rel=0',
    badge: '5.4K Views • New',
  },
  {
    id: 'scary-kaala-chakra',
    youtubeId: 'OOV5vpw0Opc',
    channel: 'Scary Crow',
    title: 'काला चक्र | Kaala Chakra | Psychological Suspense Horror Story',
    category: 'Horror Film',
    duration: '49:55',
    views: '557 views',
    published: '1 month ago',
    description:
      'Feature-length 50-minute psychological horror narrative centered around a cursed amulet and dark tantric mystery.',
    thumbnail: '/images/projects/scary-kaala-chakra.png',
    videoUrl: 'https://www.youtube.com/watch?v=OOV5vpw0Opc',
    embedUrl: 'https://www.youtube-nocookie.com/embed/OOV5vpw0Opc?rel=0',
    badge: '49:55 Feature',
  },
  {
    id: 'scary-radio',
    youtubeId: 'gO5oB5gldNw',
    channel: 'Scary Crow',
    title: 'काले तंत्र में कैद रेडियो | Horror Stories | Scary Crow',
    category: 'Horror Film',
    duration: '25:02',
    views: '829 views',
    published: '1 month ago',
    description:
      'Supernatural horror tale of a possessed vintage radio trapping voices inside dark occult rituals.',
    thumbnail: '/images/projects/scary-kaala-tantra-radio.png',
    videoUrl: 'https://www.youtube.com/watch?v=gO5oB5gldNw',
    embedUrl: 'https://www.youtube-nocookie.com/embed/gO5oB5gldNw?rel=0',
  },
  {
    id: 'yt-scene-making',
    youtubeId: 'OkMJzjnFtuQ',
    channel: 'Toon Acharya',
    title: 'How to Create Story Scene रहस्यमयी लकड़हारा | Step by Step Tutorial',
    category: 'Full Breakdown',
    duration: '1:10:00',
    views: '5.3K views',
    published: '8 months ago',
    description:
      'Complete 70-minute behind-the-scenes Adobe Animate CC walkthrough showing how an entire Hindi moral story scene is staged and animated.',
    thumbnail: '/images/projects/vidhi-ka-vidhan.png',
    videoUrl: 'https://www.youtube.com/watch?v=OkMJzjnFtuQ',
    embedUrl: 'https://www.youtube-nocookie.com/embed/OkMJzjnFtuQ?rel=0',
    badge: '5.3K Views • Top Tutorial',
  },
  {
    id: 'yt-lakadhara-story',
    youtubeId: 'tS38Fz0OXXo',
    channel: 'Toon Acharya',
    title: 'रहस्यमई लकड़हारा और पिछले जन्म का कर्ज | Hindi Kahani | Moral Story',
    category: 'Animated Story',
    duration: '04:43',
    views: '4.1K views',
    published: '7 months ago',
    description:
      'Full 2D animated Hindi moral story on @ToonAcharya exploring karmic debt, forest mystery, and expressive village character acting.',
    thumbnail: '/images/projects/jadui-beej.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=tS38Fz0OXXo',
    embedUrl: 'https://www.youtube-nocookie.com/embed/tS38Fz0OXXo?rel=0',
    badge: '4.1K Views • Story',
  },
  {
    id: 'yt-hand-poses',
    youtubeId: '9XghiwuLy84',
    channel: 'Toon Acharya',
    title: 'How to Animate Hand Poses During Conversations in 2D Animation',
    category: 'Character Acting',
    duration: '18:00',
    views: '2.8K views',
    published: '2 months ago',
    description:
      'Beginner-friendly guide on using expressive hand pose swaps and natural arm arcs during 2D character dialogues.',
    thumbnail: '/images/characters/char-hand-poses.png',
    videoUrl: 'https://www.youtube.com/watch?v=9XghiwuLy84',
    embedUrl: 'https://www.youtube-nocookie.com/embed/9XghiwuLy84?rel=0',
    badge: '2.8K Views',
  },
  {
    id: 'yt-sitting-pose',
    youtubeId: 'IJqE9_qdoCU',
    channel: 'Toon Acharya',
    title: 'How to Make Sitting Pose in Adobe Animate CC | बैठाने वाला Animation',
    category: 'Character Rigging',
    duration: '07:53',
    views: '818 views',
    published: '8 months ago',
    description:
      'Clean workflow for transitioning a standing 2D village character into a grounded sitting pose inside Adobe Animate CC.',
    thumbnail: '/images/projects/tut-sitting-pose.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=IJqE9_qdoCU',
    embedUrl: 'https://www.youtube-nocookie.com/embed/IJqE9_qdoCU?rel=0',
  },
  {
    id: 'yt-money-anim',
    youtubeId: 'fNmMQozXD_E',
    channel: 'Toon Acharya',
    title: 'Character Ko Paisa Dete Hue Animation Kaise Banaye | Step by Step Hindi',
    category: 'Prop Interaction',
    duration: '12:31',
    views: '661 views',
    published: '8 months ago',
    description:
      'Practical character-to-character prop handoff animation tutorial demonstrating hand layering, timing, and grip alignment.',
    thumbnail: '/images/projects/tut-money-anim.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=fNmMQozXD_E',
    embedUrl: 'https://www.youtube-nocookie.com/embed/fNmMQozXD_E?rel=0',
  },
  {
    id: 'yt-premanand-shorts',
    youtubeId: 'DFtDGKD61lM',
    channel: 'Toon Acharya',
    title: 'YouTube Shorts & Instagram Reels Kaise Banaye? | Premanand Ji Maharaj 2D',
    category: 'Shorts & Reels',
    duration: '08:58',
    views: '275 views',
    published: '1 month ago',
    description:
      'Creating high-retention 2D animated vertical Shorts and Instagram Reels with clean framing and devotional storytelling.',
    thumbnail: '/images/projects/premanand-scene.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=DFtDGKD61lM',
    embedUrl: 'https://www.youtube-nocookie.com/embed/DFtDGKD61lM?rel=0',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    shortcode: 'Dgu2EonA4fW',
    kind: 'reel',
    title: 'Toon Acharya Animated Reel',
    caption: '2D character storytelling, dialogue pacing, and Indian visual craft in vertical 9:16 format.',
    date: 'Dec 09, 2026',
    url: 'https://www.instagram.com/toonacharya/reel/Dgu2EonA4fW/',
    embedUrl: 'https://www.instagram.com/reel/Dgu2EonA4fW/embed/',
    category: 'Instagram Reel',
    image: '/images/projects/vidhi-ka-vidhan.png',
  },
  {
    id: 'ig-2',
    shortcode: 'DfhaAhJzxSb',
    kind: 'reel',
    title: 'Hindi Cartoon Scene Reel',
    caption: 'Expressive 2D animation clip from the @toonacharya sketchbook and production timeline.',
    date: 'Nov 09, 2026',
    url: 'https://www.instagram.com/toonacharya/reel/DfhaAhJzxSb/',
    embedUrl: 'https://www.instagram.com/reel/DfhaAhJzxSb/embed/',
    category: '2D Storytelling',
    image: '/images/projects/garib-pav-bhaji.png',
  },
  {
    id: 'ig-3',
    shortcode: 'DeOOxgguyWO',
    kind: 'p',
    title: 'Toon Acharya Studio Post',
    caption: 'Behind-the-scenes animation craft, character setup, and community updates from @toonacharya.',
    date: 'Oct 07, 2026',
    url: 'https://www.instagram.com/toonacharya/p/DeOOxgguyWO/',
    embedUrl: 'https://www.instagram.com/p/DeOOxgguyWO/embed/',
    category: 'Studio Update',
    image: '/images/toon-acharya-hero.jpg',
  },
  {
    id: 'ig-4',
    shortcode: 'DXre1qcAF3C',
    kind: 'reel',
    title: 'Character Acting & Motion Reel',
    caption: 'Frame-by-frame motion timing and character expression study shared on @toonacharya.',
    date: 'Apr 28, 2026',
    url: 'https://www.instagram.com/toonacharya/reel/DXre1qcAF3C/',
    embedUrl: 'https://www.instagram.com/reel/DXre1qcAF3C/embed/',
    category: 'Animation Study',
    image: '/images/projects/scary-kaala-chakra.png',
  },
  {
    id: 'ig-5',
    shortcode: 'Dguz9KVAfB3',
    kind: 'reel',
    title: 'Mythology & Moral Hook Reel',
    caption: 'Short-form visual hook crafted for Instagram Reels and YouTube Shorts.',
    date: 'Dec 09, 2026',
    url: 'https://www.instagram.com/toonacharya/reel/Dguz9KVAfB3/',
    embedUrl: 'https://www.instagram.com/reel/Dguz9KVAfB3/embed/',
    category: 'Story Hook',
    image: '/images/projects/raja-ka-bhram.png',
  },
  {
    id: 'ig-6',
    shortcode: 'DXKBdPmjDOI',
    kind: 'reel',
    title: 'Animate CC Workflow Clip',
    caption: 'Rigging, posing, and scene lighting breakdown straight from the Adobe Animate workspace.',
    date: 'Apr 15, 2026',
    url: 'https://www.instagram.com/toonacharya/reel/DXKBdPmjDOI/',
    embedUrl: 'https://www.instagram.com/reel/DXKBdPmjDOI/embed/',
    category: 'BTS Workflow',
    image: '/images/projects/scary-kaala-tantra-radio.png',
  },
];

export const TOOLKIT_CATEGORIES = [
  {
    title: '2D Animation & Craft',
    description: 'Body mechanics, expressive acting, and production-grade timing.',
    skills: [
      { name: 'Adobe Animate CC', level: 'Primary Tool', highlight: 'Symbol rigs, timelines & scene builds' },
      { name: 'Character Animation', level: 'Senior', highlight: 'Weight, arcs & expressive acting' },
      { name: 'Lip Sync', level: 'Expert', highlight: 'Hindi & English phoneme mouth timing' },
      { name: 'Traditional & Frame-by-Frame', level: 'Core Craft', highlight: 'Squash-and-stretch & smear frames' },
      { name: 'Character Rigging', level: 'Advanced', highlight: 'Multi-pose cutouts & hand pose libraries' },
    ],
  },
  {
    title: 'Design & Storyboarding',
    description: 'Translating scripts into clear storyboards, assets, and scene layouts.',
    skills: [
      { name: 'Storyboarding & Animatics', level: 'Production', highlight: 'Script-to-screen pacing & staging' },
      { name: 'Character Design', level: 'Mastery', highlight: 'Indian villagers, sages, horror & modern cast' },
      { name: 'Motion Graphics', level: 'Advanced', highlight: 'Transitions, VFX & title compositing' },
      { name: 'Video Editing', level: 'Production', highlight: 'Long-form episodes & 9:16 Reels cuts' },
      { name: 'Computer & 3D Awareness', level: 'Hybrid', highlight: 'Multiplane depth & puppet studio rigs' },
    ],
  },
  {
    title: 'Creator & Education Hub',
    description: 'Two YouTube channels, Instagram Reels, and community mentorship.',
    skills: [
      { name: 'Scary Crow (@ScaryCrow-v8v)', level: '464.4K+ Views', highlight: 'Hindi 2D horror & suspense films' },
      { name: 'Toon Acharya (@ToonAcharya)', level: '113+ Videos', highlight: 'Moral stories & Animate CC tutorials' },
      { name: 'Live Q&A Doubt Clearing', level: 'Community', highlight: 'Interactive troubleshooting streams' },
      { name: 'Animation Production', level: 'End-to-End', highlight: 'Voice, SFX, subtitles & 4K delivery' },
    ],
  },
];
