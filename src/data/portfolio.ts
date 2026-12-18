export type ProjectId =
  | "squid"
  | "metadrop"
  | "walletconnect"
  | "zora"
  | "status"
  | "opera";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCollaborator {
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: ProjectId;
  name: string;
  italic: boolean;
  /** Solid cardstock surface harmonized with DESIGN.md Warm Charcoal -> Graphite ramp */
  bg: string;
  bd: string;
  mobileTabW: number;
  scope: string;
  position: string;
  time: string;
  tags: string[];
  links: ProjectLink[];
  collaborators: ProjectCollaborator[];
}

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  projectId: ProjectId | null;
}

export const BRAND = {
  name: "Madueke",
  shortName: "Maciej",
  monogram: "MZ",
  pronunciation: 'pronounced “much-yay”',
  role: "Designer",
  subtitle: "“Website”",
  city: "Helsinki",
  location: "Helsinki, FI",
  timezone: "Europe/Helsinki",
  timezoneLabel: "Helsinki time (EET/EEST)",
  studioHours: { openHour: 9, closeHour: 17 },
  email: "praisejournal2@gmail.com",
  socialUrl: "https://x.com/madueke",
  socialLabel: "x.com/madueke",
  heroHeadlineLine1: "Idea to",
  heroHeadlineLine2: "reality",
  shortBio:
    "I help ambitious founders and companies in bringing their ideas and products to life from 0→1.",
  availabilityTitle: "Available for work",
  availabilitySubtitle: "on selected projects",
  rateLine1: "$16,000/month flat fee.",
  rateLine2: "Minimum 3 month contract",
  engagementTerms: "$16,000/month flat fee · Minimum 3 month contract",
  bioParagraphs: [
    "I’m a generalist designer based in Helsinki. I started my studio in 2010 after graduating in graphic design, with a simple belief that software, no matter how complex, doesn’t deserve to be boring.",
    "Since then, I’ve worked with teams of two and companies of thousands, making distinctive products used by more than 160 million people every day and building opinionated brands to support them.",
    "I combine strategic thinking with precise execution to design products which are equal parts love for the craft: visuals, typography, animation, code. And the business: adoption, retention, churn, monetisation.",
    "In my work I synthesise inputs such as ideas, problems and goals into sharp outputs: blueprints on what to build, how and why. I use AI as a force multiplier and collaborate with a network of friends whenever I need to extend my creative range.",
    "I join early stage startups as their first design hire and take full leadership over product and brand design. I do my best work when paired with ambitious founders, who need a creative partner to give their ideas definition. If that sounds like you, let’s chat.",
  ],
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: "squid",
    name: "Squid",
    italic: false,
    bg: "#1D1E24",
    bd: "#393A42",
    mobileTabW: 136,
    scope:
      "I led design at Squid, working with the founders to create a blueprint for expanding into new verticals with a neobank app and a market-trading terminal. I also redesigned the existing product range and worked with creative partners to develop the brand.",
    position: "Design Lead",
    time: "2024 → 2025",
    tags: ["Product Design", "Brand", "Design Systems"],
    links: [
      { label: "Website", href: "https://www.squidrouter.com" },
      { label: "App", href: "https://app.squidrouter.com" },
    ],
    collaborators: [
      { label: "@ecdsafu", href: "https://x.com/ecdsafu" },
      { label: "@aliceplex", href: "https://x.com/aliceplex" },
      { label: "@discoblock", href: "https://x.com/discoblock" },
      { label: "@gena_ibc", href: "https://x.com/gena_ibc" },
    ],
  },
  {
    id: "metadrop",
    name: "Metadrop",
    italic: false,
    bg: "#212228",
    bd: "#3D3E46",
    mobileTabW: 166,
    scope:
      "As lead designer at Metadrop, I designed products that helped creators assemble and sell collections, as well as interfaces for trading and exploring them. I also helped pivot the company toward a coin launchpad and shape its brand.",
    position: "Design Lead",
    time: "2023",
    tags: ["Product Design", "Art Direction", "Branding"],
    links: [{ label: "Website", href: "https://metadrop.com" }],
    collaborators: [
      { label: "@psyopcop", href: "https://x.com/psyopcop" },
      { label: "@clorbus", href: "https://x.com/clorbus" },
      { label: "@MaxRovensky", href: "https://x.com/MaxRovensky" },
      { label: "@0xCucu", href: "https://x.com/0xCucu" },
    ],
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    italic: false,
    bg: "#25262D",
    bd: "#414149",
    mobileTabW: 214,
    scope:
      "As WalletConnect's first designer, I led design from zero to one across product, brand and marketing. I overhauled one of crypto's most iconic products, introduced new ones, and created and art-directed the brand identity across its touchpoints.",
    position: "Head of Design",
    time: "2022 → 2023",
    tags: ["Design Systems", "Branding", "Product Design"],
    links: [
      { label: "Website", href: "https://walletconnect.com" },
      { label: "SDK", href: "https://docs.walletconnect.com" },
    ],
    collaborators: [
      { label: "@pedrouid", href: "https://x.com/pedrouid" },
      { label: "@xzilja", href: "https://x.com/xzilja" },
      { label: "@digitlartifacts", href: "https://x.com/digitlartifacts" },
      { label: "@wwwwednesday", href: "https://x.com/wwwwednesday" },
    ],
  },
  {
    id: "zora",
    name: "Zora",
    italic: false,
    bg: "#282930",
    bd: "#44454E",
    mobileTabW: 130,
    scope:
      "I designed the Zora iOS app and worked on its marketplace, including art discovery and trading, NFT minting, royalties and creator profiles.",
    position: "Product Designer",
    time: "2021 → 2022",
    tags: ["Product Design", "iOS", "Marketplace"],
    links: [
      { label: "Website", href: "https://zora.co" },
      { label: "App", href: "https://zora.co" },
    ],
    collaborators: [
      { label: "@js_horne", href: "https://x.com/js_horne" },
      { label: "@__ASEC", href: "https://x.com/__ASEC" },
      { label: "@undmiro", href: "https://x.com/undmiro" },
      { label: "@slavakim", href: "https://x.com/slavakim" },
      { label: "@lily___digital", href: "https://x.com/lily___digital" },
      { label: "@wowbestie", href: "https://x.com/wowbestie" },
      { label: "@ethandaya", href: "https://x.com/ethandaya" },
    ],
  },
  {
    id: "status",
    name: "Status",
    italic: false,
    bg: "#2C2D34",
    bd: "#474851",
    mobileTabW: 144,
    scope:
      "I was the principal designer for the Status mobile app and led the startup's pivot to tokenised communities. I also prototyped and validated ideas around privacy, onchain economies and governance systems.",
    position: "Design Lead",
    time: "2018 → 2021",
    tags: ["Product Design", "Privacy", "Design Systems"],
    links: [
      { label: "Website", href: "https://status.app" },
      { label: "App", href: "https://status.app" },
    ],
    collaborators: [
      { label: "@hesterbruikman", href: "https://x.com/hesterbruikman" },
      { label: "@denis_sharypin", href: "https://x.com/denis_sharypin" },
      { label: "@undmiro", href: "https://x.com/undmiro" },
      { label: "@simonricoo", href: "https://x.com/simonricoo" },
      { label: "@carlfairclough", href: "https://x.com/carlfairclough" },
    ],
  },
  {
    id: "opera",
    name: "Opera",
    italic: true,
    bg: "#303138",
    bd: "#4C4D57",
    mobileTabW: 140,
    scope:
      "I reimagined and redesigned Opera for Mac from the ground up as part of a company-wide effort to overhaul its products, codenamed “Reborn”.",
    position: "Product Designer",
    time: "2016 → 2017",
    tags: ["Product Design", "macOS", "Browser"],
    links: [
      { label: "Website", href: "https://opera.com" },
      { label: "Press Release", href: "https://blogs.opera.com" },
    ],
    collaborators: [
      { label: "Piotr", href: "https://linkedin.com/in/kozakpiotr" },
      { label: "Michal", href: "https://michaljawinski.com/" },
      { label: "Marcin", href: "https://linkedin.com/in/marcinmnich" },
    ],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  { period: "2024–2025", company: "Squid", role: "Design Lead", projectId: "squid" },
  { period: "2023", company: "Metadrop", role: "Design Lead", projectId: "metadrop" },
  { period: "2022–2023", company: "WalletConnect", role: "Head of Design", projectId: "walletconnect" },
  { period: "2021–2022", company: "Zora", role: "Product Designer", projectId: "zora" },
  { period: "2021", company: "Mozilla Labs", role: "Design Lead", projectId: null },
  { period: "2018–2021", company: "Status", role: "Design Lead", projectId: "status" },
  { period: "2017–2018", company: "Aintu", role: "Product Designer", projectId: null },
  { period: "2016–2017", company: "Opera", role: "Product Designer", projectId: "opera" },
  { period: "2015–2016", company: "Explain Everything", role: "Product Designer", projectId: null },
  { period: "2013–2015", company: "Intive", role: "Designer", projectId: null },
  { period: "2012–2013", company: "Good / BlackBerry", role: "Designer", projectId: null },
];

export const JOB_YEARS_SPAN = [2, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2];
