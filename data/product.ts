export interface HighlightSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  theme: "light" | "dark";
  media: "pro" | "case" | "wave" | "pulse" | "translate";
}

export interface AudioMode {
  id: string;
  label: string;
  headline: string;
  description: string;
  suppression: string;
  waveIntensity: "calm" | "adaptive" | "open" | "voice";
}

export interface BatterySpec {
  label: string;
  value: string;
  detail: string;
  percent: number;
}

export type ProductCategory = "all" | "pro" | "open" | "over-ear" | "wired";

export interface ProductItem {
  id: string;
  name: string;
  badge: string;
  category: Exclude<ProductCategory, "all">;
  price: string;
  tagline: string;
  description: string;
  connection: string;
  battery: string;
  resistance: string;
  highlights: string[];
  image: string;
  surfaceClass: string;
  dark?: boolean;
}

export const PRODUCT_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "All Models" },
  { id: "pro", label: "AirPods Pro" },
  { id: "open", label: "AirPods 4" },
  { id: "over-ear", label: "AirPods Max" },
  { id: "wired", label: "Wired EarPods" },
];


export const PRODUCT_LINEUP: ProductItem[] = [
  {
    id: "airpods-pro-3",
    name: "AirPods Pro 3",
    badge: "New Flagship",
    category: "pro",
    price: "₹27,900*",
    tagline: "Silence the noise. Hear every detail.",
    description:
      "Discover an entirely new level of listening with AirPods Pro 3. Advanced Active Noise Cancellation helps create an immersive personal sound experience, while Adaptive Audio intelligently responds to your surroundings. Enjoy personalised Spatial Audio, comfortable ear tips, seamless connectivity, and intelligent features designed to make every moment sound extraordinary.",
    connection: "Apple H2 + USB-C Charging Case",
    battery: "Up to 8 hrs (ANC on)",
    resistance: "IP57 Dust, Sweat & Water",
    highlights: [
      "Advanced Active Noise Cancellation for immersive listening",
      "Adaptive Audio automatically adjusts to your environment",
      "Personalised Spatial Audio for a three-dimensional experience",
      "Comfortable in-ear design with multiple ear tip sizes",
      "Compact USB-C charging case with convenient charging options",
    ],
    image: "/images/airpods-pro-3.jpg",
    surfaceClass: "bg-[#f3f3f5]",
  },
  {
    id: "airpods-4-pro-anc",
    name: "AirPods 4 with ANC",
    badge: "ANC Edition",
    category: "pro",
    price: "₹17,900*",
    tagline: "Open-ear comfort. Immersive sound.",
    description:
      "Enjoy the freedom of an open-ear design with the power of Active Noise Cancellation. AirPods 4 combine a refined ergonomic shape with rich, detailed audio and intelligent sound features. From your favourite playlists to important conversations, experience effortless wireless listening wherever your day takes you.",
    connection: "Apple H2 + Bluetooth",
    battery: "Up to 4 hrs (ANC on)",
    resistance: "IP54 Dust, Sweat & Water",
    highlights: [
      "Active Noise Cancellation in an open-ear design",
      "Adaptive Audio for a balanced listening experience",
      "Conversation Awareness automatically responds when you speak",
      "Personalised Spatial Audio with dynamic head tracking",
      "Compact USB-C charging case with wireless charging support",
    ],
    image: "/images/airpods-hero.jpg",
    surfaceClass: "bg-[#d1d1d1]",
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro 2",
    badge: "Pro Classic",
    category: "pro",
    price: "₹24,900*",
    tagline: "Powerful sound. Personalised to you.",
    description:
      "Experience exceptional audio with AirPods Pro 2. Designed around the Apple H2 chip, they bring powerful noise cancellation, immersive Spatial Audio, and intelligent listening modes together in one compact design. Switch effortlessly between focused listening and the sounds around you with a listening experience that adapts to your everyday life.",
    connection: "Apple H2 + USB-C Charging Case",
    battery: "Up to 6 hrs (ANC on)",
    resistance: "IP54 Dust, Sweat & Water",
    highlights: [
      "Powerful Active Noise Cancellation for focused listening",
      "Adaptive Audio intelligently blends listening modes",
      "Transparency mode keeps you connected to your surroundings",
      "Touch controls for easy playback and volume adjustment",
      "Personalised Spatial Audio for immersive entertainment",
    ],
    image: "/images/airpods-pro-case.jpg",
    surfaceClass: "bg-white",
  },
  {
    id: "airpods-4",
    name: "AirPods 4",
    badge: "Open-Ear",
    category: "open",
    price: "₹12,900*",
    tagline: "Everyday comfort. Extraordinary sound.",
    description:
      "Meet AirPods 4, created for effortless listening throughout your day. Their redesigned open-ear shape delivers a comfortable fit, while the Apple H2 chip powers clear audio, personalised Spatial Audio, and enhanced voice quality. Lightweight, intuitive, and easy to connect, they make wireless listening feel natural.",
    connection: "Apple H2 + Bluetooth",
    battery: "Up to 5 hrs per charge",
    resistance: "IP54 Dust, Sweat & Water",
    highlights: [
      "Redesigned open-ear shape for comfortable everyday use",
      "Rich, detailed sound powered by the Apple H2 chip",
      "Personalised Spatial Audio with dynamic head tracking",
      "Voice Isolation for clearer phone conversations",
      "Small and portable USB-C charging case",
    ],
    image: "/images/airpods-4.jpg",
    surfaceClass: "bg-white",
  },
  {
    id: "airpods-max",
    name: "AirPods Max",
    badge: "Over-Ear",
    category: "over-ear",
    price: "₹74,900*",
    tagline: "High-fidelity sound. Unmistakable design.",
    description:
      "Step into a world of high-fidelity audio with AirPods Max. Their custom acoustic design, over-ear cushions, and breathable knit-mesh canopy create an exceptional listening experience. Enjoy immersive Spatial Audio, Active Noise Cancellation, and intuitive Digital Crown controls, all brought together in a distinctive over-ear design.",
    connection: "Apple H1 + USB-C",
    battery: "Up to 20 hrs with ANC",
    resistance: "No official IP water-resistance rating",
    highlights: [
      "Custom acoustic design for high-fidelity listening",
      "Active Noise Cancellation for immersive sound",
      "Transparency mode to hear the world around you",
      "Digital Crown for precise volume and playback control",
      "Personalised Spatial Audio for an immersive experience",
    ],
    image: "/images/airpods-max.jpg",
    surfaceClass: "bg-[#f6f6f8]",
  },
  {
    id: "earpods-lightning",
    name: "EarPods (Lightning Connector)",
    badge: "Wired",
    category: "wired",
    price: "₹2,190*",
    tagline: "Simple connection. Clear, reliable sound.",
    description:
      "Enjoy straightforward listening with Apple EarPods featuring a Lightning Connector. Their distinctive ergonomic shape is designed around the geometry of the ear for a comfortable fit. With clear audio, a convenient built-in remote, and a direct wired connection, EarPods offer a simple and dependable everyday audio experience.",
    connection: "Wired Lightning Connector",
    battery: "No charging required",
    resistance: "No official IP water-resistance rating",
    highlights: [
      "Direct Lightning connection for convenient wired listening",
      "Ergonomic design shaped for comfortable everyday wear",
      "Built-in remote for music, calls, and volume control",
      "Clear audio for music, videos, and conversations",
      "Plug-and-play connection with compatible Apple devices",
    ],
    image: "/images/earpods-lightning.jpg",
    surfaceClass: "bg-black",
    dark: true,
  },
];


export const HIGHLIGHT_SLIDES: HighlightSlide[] = [
  {
    id: "anc",
    tag: "Active Noise Cancellation",
    title: "Your world. Without the noise.",
    description:
      "Immerse yourself in the sounds you love. Advanced acoustic engineering and intelligent noise cancellation help minimise unwanted distractions, bringing every note, voice, and detail closer to you.",
    stat: "2×",
    statLabel: "More ANC vs. Pro 2",
    theme: "light",
    media: "pro",
  },
  {
    id: "heart-rate",
    tag: "Heart Rate Sensing",
    title: "Move more. Know more.",
    description:
      "Make every workout count. Integrated optical sensors help track your heart rate and workout activity, giving you useful insights into your performance across supported fitness activities.",
    stat: "50+",
    statLabel: "Workout types supported",
    theme: "dark",
    media: "pulse",
  },
  {
    id: "live-translation",
    tag: "Live Translation",
    title: "Different languages. One connection.",
    description:
      "Connect beyond words with Live Translation. Experience a more natural way to communicate across languages and make conversations feel closer, wherever life takes you.",
    stat: "RT",
    statLabel: "Real-time translation",
    theme: "dark",
    media: "translate",
  },
  {
    id: "fit",
    tag: "Redesigned Fit & IP57",
    title: "Made to fit. Designed to move.",
    description:
      "Comfort meets thoughtful engineering. A refined in-ear design, multiple ear tip sizes, and enhanced durability help your AirPods stay comfortable and ready for everyday adventures.",
    stat: "IP57",
    statLabel: "Dust, sweat & water resistant",
    theme: "light",
    media: "case",
  },
  {
    id: "hearing",
    tag: "Hearing Health",
    title: "More than sound. A better way to hear.",
    description:
      "Take a more thoughtful approach to your hearing experience. Explore intelligent hearing features designed to help you understand, personalise, and protect the way you listen.",
    stat: "360°",
    statLabel: "Personalised Spatial Audio",
    theme: "dark",
    media: "wave",
  },
];

export const AUDIO_MODES: AudioMode[] = [
  {
    id: "anc",
    label: "Noise Cancellation",
    headline: "Find your own quiet.",
    description:
      "Leave distractions behind with Active Noise Cancellation. Advanced microphones and acoustic processing work together to reduce surrounding noise, so you can focus on what you love.",
    suppression: "Maximum Focus",
    waveIntensity: "calm",
  },
  {
    id: "adaptive",
    label: "Adaptive Audio",
    headline: "Sound that adapts to your world.",
    description:
      "Move effortlessly between environments. Adaptive Audio intelligently adjusts the balance between noise cancellation and transparency based on the sounds around you.",
    suppression: "Smart Balance",
    waveIntensity: "adaptive",
  },
  {
    id: "transparency",
    label: "Transparency",
    headline: "Stay connected to everything around you.",
    description:
      "Let the outside world come naturally into your listening experience. Transparency mode helps you hear conversations, announcements, and everyday sounds without removing your AirPods.",
    suppression: "Natural Awareness",
    waveIntensity: "open",
  },
  {
    id: "conversation",
    label: "Conversation Awareness",
    headline: "Your conversations come first.",
    description:
      "When you start speaking, Conversation Awareness automatically lowers your media volume and brings nearby voices forward, making everyday interactions feel effortless.",
    suppression: "Smart Conversation",
    waveIntensity: "voice",
  },
];

export const BATTERY_SPECS: BatterySpec[] = [
  {
    label: "Listening Time (ANC On)",
    value: "Up to 8 hrs",
    detail:
      "Enjoy hours of uninterrupted listening on a single charge with Active Noise Cancellation enabled.",
    percent: 80,
  },
  {
    label: "Transparency / Hearing Mode",
    value: "Up to 10 hrs",
    detail:
      "Stay connected to your surroundings and enjoy extended listening in supported hearing modes.",
    percent: 100,
  },
  {
    label: "Fast Charge in Case",
    value: "5 min ≈ 1 hr",
    detail:
      "Short on time? A quick charge gives you more time to enjoy your favourite music and podcasts.",
    percent: 38,
  },
];

export const TECH_BADGES = [
  { value: "H2", label: "Apple Headphone Chip" },
  { value: "U2", label: "Precision Finding Technology" },
  { value: "5.55g", label: "Weight per Earbud" },
  { value: "5 Sizes", label: "Customisable Ear Tips" },
];
