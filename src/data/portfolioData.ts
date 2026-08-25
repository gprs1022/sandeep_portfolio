export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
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
  category: 'Folk' | 'Traditional' | 'Mythological' | 'Male' | 'Female' | 'Experimental';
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
  title: string;
  category: string;
  duration: string;
  views: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  badge?: string;
}

export interface InstagramPost {
  id: string;
  title: string;
  caption: string;
  date: string;
  url: string;
  category: string;
  image: string;
}

export const PERSONAL_INFO = {
  name: 'Sandeep Singh',
  brandName: 'Toon Acharya',
  initials: 'TA',
  roles: [
    '2D Animator',
    'Animation Creator',
    'Visual Storyteller',
    'YouTube Creator',
    'Animation Educator'
  ],
  headline: 'I bring stories to life, one frame at a time.',
  bioSummary: "I'm Sandeep Singh — a 2D animator and creator exploring Indian stories, characters and imagination through animation.",
  longBio: [
    "I'm Sandeep Singh, a 2D animator and creator building my journey one frame at a time. I love creating expressive characters, experimenting with movement and exploring the possibilities of visual storytelling.",
    "My work is especially inspired by Indian characters, culture and stories — bringing familiar visual elements, traditional attire, rich mythology and folklore into the vibrant world of 2D animation.",
    "Alongside animation production, I share my creative process and journey through online content, YouTube tutorials, and community discussions — helping fellow artists discover the world behind the finished frame."
  ],
  email: 'sandeepsingh957528@gmail.com',
  instagram: 'https://www.instagram.com/toonacharya/',
  telegram: 'https://t.me/Toonacharya',
  youtube: 'https://youtube.com/@toonacharya',
  location: 'India',
  showreelUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0',
  currentYear: 2026,
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'flute-of-vrindavan',
    number: '01',
    title: 'The Flute of Vrindavan',
    subtitle: 'Character Animation & Cultural Nuance',
    category: 'Character Animation',
    year: '2026',
    duration: '0:48',
    fps: '24 fps',
    tags: ['2D Animation', 'Character Design', 'Traditional Clothing', 'Expressive Acting'],
    shortDescription: 'Bringing expressive Indian-inspired characters to life through fluid hand-drawn 2D animation, delicate flute playing postures, and organic cloth physics.',
    heroQuote: 'Every gesture carries centuries of Indian folklore, distilled into 24 frames per second.',
    concept: 'An exploration of lyrical character motion and traditional aesthetics. The goal was to animate the subtle finger movements, eye direction, and gentle sway of a flute player while maintaining expressive line weight and stylized Indian iconography.',
    characterDesign: {
      title: 'Stylized Indian Iconography',
      description: 'Hand-crafted silhouette featuring flowing peacock-feathered turban, draped saffron dhoti with layered linework, and soft facial expressions capturing playful innocence.',
      highlights: ['Flowing draped cloth physics', 'Expressive eye blinks & micro-smiles', 'Traditional jewelry articulation', 'Distinct dynamic silhouette'],
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop'
    },
    storyboard: {
      title: 'Cinematic Beat Breakdown',
      description: 'Carefully staged key poses focusing on the anticipation before the flute touches the lips, followed by lyrical camera push-in during the melodic climax.',
      panels: [
        { frame: '01 - Establishing', note: 'Wide shot under the Kadamba tree, dusk ambiance', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' },
        { frame: '02 - Anticipation', note: 'Close-up on hands lifting the bamboo flute', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop' },
        { frame: '03 - Performance', note: 'Full character sway with synchronized cloth ripples', image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop' },
        { frame: '04 - Resolution', note: 'Smiling eye-contact frame transitioning into logo mark', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop' }
      ]
    },
    processSteps: [
      { phase: 'Phase 01', title: 'Rough Gesture Pass', description: 'Loose pencil strokes defining rhythm and center of gravity.', visualType: 'rough', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Phase 02', title: 'Key Frame Timing', description: 'Spacing charts calibrated on 2s with snappy acceleration.', visualType: 'sketch', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Phase 03', title: 'Vector Clean-up', description: 'Crisp tapered ink lines preserving hand-drawn vitality.', visualType: 'rig', image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Phase 04', title: 'Warm Palette & Comp', description: 'Saffron, turmeric yellow and dusk teal with soft ambient bloom.', visualType: 'final', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop' }
    ],
    techniques: ['2D Character Animation', 'Frame-by-Frame Linework', 'Cloth Simulation Overlap', 'Traditional Indian Storytelling', 'Cinematic Compositing'],
    videoUrl: 'https://www.youtube-nocookie.com/embed/DXre1qcAF3C',
    posterImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop',
    bannerGradient: 'from-[#ff6b35]/20 via-[#181614] to-[#0a0908]'
  },
  {
    id: 'warrior-of-the-desert',
    number: '02',
    title: 'The Desert Sentinel',
    subtitle: 'Full Animation Pipeline & Rigging Study',
    category: 'Animation Process',
    year: '2025',
    duration: '1:12',
    fps: '24 fps',
    tags: ['Cutout Rigging', 'Lip-Sync', 'Character Poses', 'Timeline Pacing', 'Rough to Final'],
    shortDescription: 'A comprehensive study dissecting the full animation pipeline: from rough thumbnail gestures and bone rigging to phonetic lip-sync and final color compositing.',
    heroQuote: 'Bridging the gap between flexible bone rigs and the organic soul of hand-drawn animation.',
    concept: 'Demonstrating how a robust hybrid 2D pipeline operates in a modern creator studio. We developed custom character deformers and facial switch layers to allow expressive Rajasthani dialogue delivery while keeping production fast and flexible.',
    characterDesign: {
      title: 'Rajasthani Turbaned Sentinel',
      description: 'A rugged royal guard from the dunes of Thar, featuring an ornate saffron pagdi, majestic mustache curves, and leather armor accents designed for dynamic 3/4 turnarounds.',
      highlights: ['Custom head turn with 5-angle interpolation', 'Smart bone phoneme mouth chart', 'Layered scarf physics with secondary overlap', 'Bold geometric silhouette'],
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop'
    },
    storyboard: {
      title: 'Action Staging & Dialogue Beats',
      description: 'A dramatic dialogue delivery as the sentinel spots an approaching storm, drawing his ceremonial talwar with calculated weight.',
      panels: [
        { frame: '01 - Wide Stance', note: 'Silhouette against setting desert sun, wind kicking up dust', image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop' },
        { frame: '02 - Dialogue Start', note: 'Close up on jaw movement with distinct "T" and "O" visemes', image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop' },
        { frame: '03 - Arm Reach', note: 'Anticipation pose before gripping the hilt', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop' },
        { frame: '04 - Blade Unsheath', note: 'Fast smear frame across 2 frames with dynamic arc', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' }
      ]
    },
    processSteps: [
      { phase: 'Step 01', title: 'Rough Poses & Beats', description: 'Establishing extreme keyframes and center-of-mass balance.', visualType: 'rough', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Step 02', title: 'Cutout Rig & Bones', description: 'Setting parent-child hierarchy and rotational limits.', visualType: 'rig', image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Step 03', title: 'Phonetic Lip Sync', description: 'Scrubbing audio wave and keying mouth shapes on vowels/consonants.', visualType: 'sketch', image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop' },
      { phase: 'Step 04', title: 'Final Lighting & Grain', description: 'Golden hour rim lighting with atmospheric sand dust simulation.', visualType: 'final', image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop' }
    ],
    techniques: ['Character Rigging', 'Phoneme Lip-Syncing', 'Key Pose Calibration', 'Arc & Timing Control', 'Film Lighting & Compositing'],
    videoUrl: 'https://www.youtube-nocookie.com/embed/DXKBdPmjDOI',
    posterImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200&auto=format&fit=crop',
    bannerGradient: 'from-[#e5a93b]/20 via-[#181614] to-[#0a0908]'
  },
  {
    id: 'monsoon-melodies',
    number: '03',
    title: 'Monsoon Melodies',
    subtitle: 'Indian Storytelling & Folklore',
    category: 'Indian Storytelling',
    year: '2025',
    duration: '1:35',
    fps: '24 fps',
    tags: ['Indian Folklore', 'Traditional Attire', 'Atmospheric Lighting', 'Emotional Storytelling'],
    shortDescription: 'Focusing on traditional Indian attire, rain-drenched earth aesthetics, and heartfelt visual storytelling celebrating the timeless arrival of the monsoon.',
    heroQuote: 'Animation steeped in cultural memory — where rain drops fall with the rhythm of classical taals.',
    concept: 'An evocative short story about a village girl running through the first monsoon downpour to release a paper boat into the courtyard pond. We focused on authentic Indian textile drapes (dupatta and ghagra), rain drop splashes, and evocative monsoon dusk color palettes.',
    characterDesign: {
      title: 'Meera — The Village Free Spirit',
      description: 'Designed with soft rounded anatomy, energetic posture, and expressive eyes reflecting anticipation. Her indigo and marigold ghagra-choli flows dynamically in the storm wind.',
      highlights: ['Dynamic dual-tone dupatta flutter', 'Detailed rain droplet interaction', 'Childlike wonder expression sheet', 'Warm earthen color palette'],
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop'
    },
    storyboard: {
      title: 'Poetic Atmosphere & Narrative Flow',
      description: 'Slow poetic camera moves building from dry summer dust to the euphoric explosion of lightning and swirling rain.',
      panels: [
        { frame: '01 - The First Drop', note: 'Single raindrop hitting cracked earth in slow-motion', image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=600&auto=format&fit=crop' },
        { frame: '02 - The Burst', note: 'Meera rushes onto the veranda, hands open to the sky', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop' },
        { frame: '03 - Paper Boat', note: 'Floating folded boat ripples the water under lantern light', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' },
        { frame: '04 - Rain Dance', note: 'Joyful 360-degree twirl with ghagra expanding into a flower', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop' }
      ]
    },
    processSteps: [
      { phase: '01 Concept', title: 'Folk Color Script', description: 'Developing the emotional color arc from dusty sepia to lush indigo.', visualType: 'color', image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=600&auto=format&fit=crop' },
      { phase: '02 Animation', title: 'Fluid Twirl Mechanics', description: 'Hand-animating the rotational volume and fabric delay curves.', visualType: 'rough', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop' },
      { phase: '03 Effects', title: 'Hand-drawn Rain FX', description: 'Animating 2D splash rings and sliding water droplets on skin.', visualType: 'sketch', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop' },
      { phase: '04 Master Comp', title: 'Atmospheric Fog & Grain', description: 'Layering depth fog and warm lantern rim glows.', visualType: 'final', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop' }
    ],
    techniques: ['Indian Cultural Themes', 'Hand-drawn Water & Rain FX', 'Secondary Cloth Follow-Through', 'Color Scripting', 'Visual Storytelling'],
    videoUrl: 'https://www.youtube-nocookie.com/embed/DW0_kVMjHGj',
    posterImage: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=1200&auto=format&fit=crop',
    bannerGradient: 'from-[#0284c7]/20 via-[#181614] to-[#0a0908]'
  },
  {
    id: 'rhythm-and-poses',
    number: '04',
    title: 'Rhythm & Poses',
    subtitle: 'Experimental Timing & Smear Dynamics',
    category: 'Experimental Animation',
    year: '2026',
    duration: '0:32',
    fps: '30 fps',
    tags: ['Smear Frames', 'Extreme Squash & Stretch', 'Impact Frames', 'Action Timing'],
    shortDescription: 'High-energy experimentation with extreme visual timing, wild smear frames, dynamic exaggeration, and rhythmic beat synchronization.',
    heroQuote: 'Breaking the rules of anatomy to find the explosive energy of raw motion.',
    concept: 'An adrenaline-fueled exercise pushing the limits of 2D animation principles. Inspired by classical martial arts (Kalaripayattu) fused with modern indie anime timing, testing how far a frame can deform without losing its visual punch.',
    characterDesign: {
      title: 'The Kinetic Monk',
      description: 'Minimalist monk silhouette stripped down to pure geometric forces — thick black calligraphic outlines capable of stretching across the entire screen in 1 frame.',
      highlights: ['Multi-limb speed smears', 'Inverted black-and-white impact flashes', 'Weight shifts with 0-frame ease-outs', 'Calligraphic brush stroke styling'],
      image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format&fit=crop'
    },
    storyboard: {
      title: 'Impact Choreography',
      description: 'Rapid-fire cuts exploring high-speed punches, airborne kicks, and dramatic pause-frame holds.',
      panels: [
        { frame: '01 - Stillness', note: 'Zen breathing state with zero movement for 12 frames', image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=600&auto=format&fit=crop' },
        { frame: '02 - The Dash', note: 'Screen-length horizontal smear lasting 1 frame', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop' },
        { frame: '03 - Impact Hold', note: 'Negative color flash with fractured line shockwave', image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop' },
        { frame: '04 - Recoil Recovery', note: 'Graceful slow-motion landing with dust swirl', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' }
      ]
    },
    processSteps: [
      { phase: '01 Timing Map', title: 'Exposure Sheet Calibration', description: 'Mapping extreme holds on 8s followed by bursts on 1s.', visualType: 'sketch', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop' },
      { phase: '02 Smears', title: 'Multiple-Limb Smear Art', description: 'Painting elongated speed trails to guide the viewer’s eye.', visualType: 'rough', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop' },
      { phase: '03 Inversions', title: 'Impact Frame Shockwaves', description: 'Designing 2-frame stark monochrome negative bursts.', visualType: 'rig', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600&auto=format&fit=crop' },
      { phase: '04 Master Export', title: 'Dynamic Camera Shake', description: 'Procedural screen shake timed with audio bass drops.', visualType: 'final', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop' }
    ],
    techniques: ['Smear Frame Construction', 'Extreme Squash & Stretch', 'Impact Inversion Frames', 'Rhythmic Beat Sync', 'Experimental Pacing'],
    videoUrl: 'https://www.youtube-nocookie.com/embed/DWWXpHQDGqP',
    posterImage: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop',
    bannerGradient: 'from-[#e11d48]/20 via-[#181614] to-[#0a0908]'
  }
];

export const CHARACTERS_GALLERY: CharacterItem[] = [
  {
    id: 'char-krishna',
    name: 'Bal Gopala',
    archetype: 'The Divine Flute Player',
    category: 'Mythological',
    tagline: 'Joyful, playful and eternally youthful.',
    description: 'A stylized 2D character exploration highlighting joyful eye micro-expressions, adorned peacock feather crown, and flowing yellow silk attire.',
    lore: 'Inspired by childhood folklore of Vrindavan, celebrating mischief, pastoral beauty, and musical transcendence.',
    specs: {
      rigBones: '42 Smart Bones',
      keyPoses: '18 Expression Visemes',
      turnaround: '5-Angle 360°'
    },
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=700&auto=format&fit=crop',
    accentColor: '#ff6b35'
  },
  {
    id: 'char-rajput',
    name: 'Rana — The Fortress Sentinel',
    archetype: 'The Desert Guardian',
    category: 'Traditional',
    tagline: 'Honor carved in stone, loyalty tempered in sand.',
    description: 'A bold, angular character design featuring a royal crimson turban, twirled mustache, and ceremonial armor etched with Indian motifs.',
    lore: 'Rooted in the historic forts of Rajasthan, embodying valor, watchful guardianship, and disciplined strength.',
    specs: {
      rigBones: '58 Dynamic Bones',
      keyPoses: '24 Combat & Stance Poses',
      turnaround: 'Full 3D Parallax Rig'
    },
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=700&auto=format&fit=crop',
    accentColor: '#e5a93b'
  },
  {
    id: 'char-kathakali',
    name: 'Rudra — The Stage Deity',
    archetype: 'Folk Theatre Performer',
    category: 'Folk',
    tagline: 'Dramatic facial expressions painted with primal emotion.',
    description: 'A hyper-expressive character design paying tribute to Kathakali dance-drama, with distinctive green Paccha makeup and massive layered crown.',
    lore: 'Celebrating the ancient storytelling traditions of Kerala, where every eye flicker and hand mudra narrates an epic.',
    specs: {
      rigBones: '64 Expressive Facial Nodes',
      keyPoses: '9 Navarasa Emotions',
      turnaround: 'Frontal & Dramatic 3/4'
    },
    image: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?q=80&w=700&auto=format&fit=crop',
    accentColor: '#10b981'
  },
  {
    id: 'char-meera',
    name: 'Meera — The Monsoon Seeker',
    archetype: 'The Village Dreamer',
    category: 'Female',
    tagline: 'Dancing with the winds of the first rain.',
    description: 'An organic, free-flowing female character design with fluttering indigo dupatta, braided hair with jasmine flowers, and big curious eyes.',
    lore: 'A symbol of rural innocence, curiosity, and deep emotional harmony with nature’s monsoon cycles.',
    specs: {
      rigBones: '36 Cloth & Hair Bones',
      keyPoses: '16 Joy & Running Poses',
      turnaround: '360° Dance Turn'
    },
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=700&auto=format&fit=crop',
    accentColor: '#0284c7'
  },
  {
    id: 'char-guru',
    name: 'Acharya — The Storyteller',
    archetype: 'The Wise Mentor',
    category: 'Traditional',
    tagline: 'Keeper of ancient parables and animator of ideas.',
    description: 'An elder character with flowing white beard, brass spectacles, and traditional khadi shawl, holding a quill that animates drawings into life.',
    lore: 'The namesake of the "Toon Acharya" universe — representing guidance, animation education, and generational wisdom.',
    specs: {
      rigBones: '48 Expressive Beard & Hand Rig',
      keyPoses: '20 Teaching & Story Gestures',
      turnaround: '3-Point Perspective'
    },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=700&auto=format&fit=crop',
    accentColor: '#d97706'
  },
  {
    id: 'char-kalarikid',
    name: 'Veer — The Kinetic Prodigy',
    archetype: 'Experimental Warrior',
    category: 'Experimental',
    tagline: 'Speed so swift it breaks the line of the frame.',
    description: 'A dynamic modern-traditional hybrid fighter character built specifically for extreme smear frames, acrobatic leaps, and shockwave impacts.',
    lore: 'An experimental character exploring high-speed movement inspired by Kalaripayattu martial traditions.',
    specs: {
      rigBones: '32 Smear & Distortion Rig',
      keyPoses: '30 Combat Extreme Beats',
      turnaround: 'Dynamic Action Turn'
    },
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=700&auto=format&fit=crop',
    accentColor: '#e11d48'
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'IDEA',
    subtitle: 'Concept, Lore & Cultural Research',
    tagline: 'Finding the spark in Indian heritage and character psychology.',
    description: 'Every project begins not on the computer, but in notebooks and visual research. We gather cultural references, traditional motifs, textiles, and emotional story beats before drawing a single frame.',
    breakdown: [
      'Story premise & character motivations',
      'Indian cultural research & visual references',
      'Moodboards and color script palettes',
      'Audio & dialogue script staging'
    ],
    visualType: 'idea',
    interactiveLabel: 'Concept Moodboard'
  },
  {
    step: '02',
    title: 'SKETCH',
    subtitle: 'Dynamic Thumbnails & Storyboarding',
    tagline: 'Choreographing camera beats and lines of action.',
    description: 'Translating the written idea into quick thumbnail storyboards. Here we define the camera focal length, character eye-lines, emotional framing, and key timing pacing.',
    breakdown: [
      'Loose thumbnail passes for silhouette clarity',
      'Line of action & dynamic staging',
      'Exposure sheet (X-sheet) timing notes',
      'Cinematic shot transitions'
    ],
    visualType: 'sketch',
    interactiveLabel: 'Storyboard Frame'
  },
  {
    step: '03',
    title: 'CHARACTER',
    subtitle: 'Turnarounds & Model Sheets',
    tagline: 'Engineering appeal, anatomy, and personality.',
    description: 'Designing the final character asset with precise turnarounds (Front, 3/4, Profile, Back), proportion charts, and expression sheets so the character stays on-model in every shot.',
    breakdown: [
      '360° turnaround model sheets',
      'Facial expression viseme matrices',
      'Clean vector linework with tapered weight',
      'Authentic costume layering & palettes'
    ],
    visualType: 'character',
    interactiveLabel: 'Model Sheet'
  },
  {
    step: '04',
    title: 'RIG',
    subtitle: 'Bone Hierarchy & Smart Deformers',
    tagline: 'Giving the vector puppet biological weight and elasticity.',
    description: 'Building custom cutout rigs with smart bones, target constraints, and smooth mesh deformers. This enables rapid posing, believable cloth physics, and automated secondary follow-through.',
    breakdown: [
      'Inverse Kinematics (IK) limb rigging',
      'Smart bone dials for eye blinks & jaw rotations',
      'Cloth overlap & hair wind secondary nodes',
      'Smooth vector patch point-level deformation'
    ],
    visualType: 'rig',
    interactiveLabel: 'Rig Skeleton'
  },
  {
    step: '05',
    title: 'ANIMATE',
    subtitle: 'Posing, In-Betweens & Phoneme Lip Sync',
    tagline: 'Infusing soul, weight, and timing into every motion.',
    description: 'The magic happens here: key poses are timed, breakdown frames sculpt the weight and arcs, and phonetic lip-sync is mapped precisely to Hindi and English dialogue waveforms.',
    breakdown: [
      'Extreme keyframe posing on 1s and 2s',
      'Spacing curves & acceleration easing',
      'Precise audio scrubbing & phoneme mapping',
      'Smear frames for ultra-fast motion punch'
    ],
    visualType: 'animate',
    interactiveLabel: 'Timeline & Lip-Sync'
  },
  {
    step: '06',
    title: 'FINAL',
    subtitle: 'Compositing, Grain & Cinematic Grade',
    tagline: 'Polishing the frames into a cinematic masterpiece.',
    description: 'Bringing all visual layers together: hand-painted watercolor or digital backgrounds, atmospheric particle dust, volumetric rim lighting, film grain, and final audio mastering.',
    breakdown: [
      'Multiplane camera depth of field',
      'Hand-crafted light bloom & rim lighting',
      'Subtle 35mm film grain & lens dust',
      'Color grading tuned for warm cinematic glow'
    ],
    visualType: 'final',
    interactiveLabel: 'Final Composite'
  }
];

export const YOUTUBE_VIDEOS: YoutubeVideo[] = [
  {
    id: 'yt-1',
    title: 'How I Animate Indian Characters in 2D (Step-by-Step Breakdown)',
    category: 'Full Workflow',
    duration: '14:20',
    views: 'YouTube Showcase',
    description: 'Watch the entire process from initial pencil sketch to final composited 2D scene, explaining Indian character costume design and dynamic cloth physics.',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/@toonacharya',
    badge: 'Featured Video'
  },
  {
    id: 'yt-2',
    title: '2D Character Rigging vs Frame-by-Frame: Which Should You Use?',
    category: 'Technique',
    duration: '11:45',
    views: 'YouTube Tutorial',
    description: 'A deep-dive comparison between puppet cutout rigging and traditional hand-drawn animation for indie creators.',
    thumbnail: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/@toonacharya',
  },
  {
    id: 'yt-3',
    title: 'Animating Expressive Eye Blinks & Smooth Dialogue Lip Sync',
    category: 'Masterclass',
    duration: '09:15',
    views: 'YouTube Guide',
    description: 'Mastering facial micro-expressions, phonetic mouth charts, and emotional timing in 2D character animation.',
    thumbnail: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop',
    videoUrl: 'https://www.youtube.com/@toonacharya',
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'post-1',
    title: 'Traditional 2D Expressions',
    caption: 'Exploring subtle eyebrow raises and smile anticipation for upcoming short animation. ✍️✨',
    date: 'Recent Post',
    url: 'https://www.instagram.com/p/DXre1qcAF3C/',
    category: 'Character Study',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'post-2',
    title: 'Desert Sentinel Rig Test',
    caption: 'Testing 3/4 head rotation and smart bone turban physics. Ready for action scenes!',
    date: 'Recent Post',
    url: 'https://www.instagram.com/p/DXKBdPmjDOI/',
    category: 'Rigging Breakdown',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'post-3',
    title: 'Monsoon Rain Droplet FX',
    caption: 'Hand-animating 2D splash rings on 1s. The hypnotic magic of traditional timing. 🌧️',
    date: 'Recent Post',
    url: 'https://www.instagram.com/p/DW0_kVMjHGj/',
    category: 'FX Animation',
    image: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'post-4',
    title: 'High-Speed Action Smears',
    caption: 'When 24fps feels too slow, you break the anatomy with wild smear frames. ⚡🔥',
    date: 'Recent Post',
    url: 'https://www.instagram.com/p/DWWXpHQDGqP/',
    category: 'Smear Frames',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop'
  }
];

export const TOOLKIT_CATEGORIES = [
  {
    title: '2D Animation & Craft',
    description: 'Frame-by-frame timing, weight distribution, and character acting.',
    skills: [
      { name: '2D Character Animation', level: 'Mastery', highlight: 'Fluid weight & organic pacing' },
      { name: 'Frame-by-Frame Linework', level: 'Core Craft', highlight: 'Hand-drawn soul & micro-expressions' },
      { name: 'Character Cutout Rigging', level: 'Advanced', highlight: 'Smart bone hierarchies & IK setup' },
      { name: 'Phonetic Lip Sync', level: 'Expert', highlight: 'Multi-lingual dialogue viseme matching' },
      { name: 'Extreme Smear Frames', level: 'Specialty', highlight: 'High-speed action & impact frames' }
    ]
  },
  {
    title: 'Design & Visual Development',
    description: 'Visual identity, turnarounds, and Indian cultural aesthetics.',
    skills: [
      { name: 'Character Design', level: 'Mastery', highlight: 'Distinctive silhouettes & attire' },
      { name: 'Visual Development', level: 'Advanced', highlight: 'Atmospheric color script & lighting' },
      { name: 'Storyboarding & Staging', level: 'Advanced', highlight: 'Cinematic composition & camera beats' },
      { name: 'Model Sheet Turnarounds', level: 'Expert', highlight: '360-degree anatomical consistency' },
      { name: 'Traditional Indian Motifs', level: 'Heritage', highlight: 'Folk art, textiles & architecture' }
    ]
  },
  {
    title: 'Storytelling & Creator Hub',
    description: 'Narrative pacing, YouTube creation, and animation education.',
    skills: [
      { name: 'Short-Form Visual Stories', level: 'Creator', highlight: 'Engaging narrative in under 60 seconds' },
      { name: 'Indian Cultural Folklore', level: 'Core Focus', highlight: 'Mythology, rural tales & heritage' },
      { name: 'Behind-the-Scenes Education', level: 'Community', highlight: 'Demystifying animation workflows' },
      { name: 'Multiplane Compositing', level: 'Production', highlight: 'Film grain, lighting bloom & depth' }
    ]
  }
];
