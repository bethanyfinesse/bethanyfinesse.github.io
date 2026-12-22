// ─────────────────────────────────────────────────────────────
//  All the words + links on the site. Edit here, nothing else.
//  Pictures go in /public/images (see public/images/IMAGES.md).
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Bethany Finesse",
  url: "https://bethanyfinesse.github.io",
  description:
    "Bethany Finesse — designer and front-end developer. I design websites, flyers, and logos — and I code, so I can build them, too.",
};

export const CONTACT = {
  email: "ibethanyfinesse@gmail.com",
  linkedin: "https://www.linkedin.com/in/bethanyfinesse",
  instagram: "https://www.instagram.com/bethanyfinesse",
  github: "https://github.com/bethanyfinesse",
  resume: "/resume.pdf",
  replyTime: "2–3 days",
};

export const NAV = [
  { id: "about", label: "about" },
  { id: "what-i-do", label: "what i do" },
  { id: "work", label: "featured work" },
] as const;

export const HERO = {
  hey: "hey, i'm",
  first: "BETHANY",
  last: "FINESSE",
  left: "GRAPHIC DESIGNER / Software Engineer",
  right: "BY BETHANY FINESSE",
  role: "graphic designer + software engineer",
  pitch: "i redesign websites so they're actually easy to use — and make pretty much anything else you can picture.",
};

/* ── ABOUT ─────────────────────────────────────────────── */
export const ABOUT_SLIDES = [
  { key: "hi", word: "hi" },
  { key: "experience", word: "Experience" },
  { key: "leadership", word: "Leadership" },
  { key: "awards", word: "Awards" },
] as const;

export const BIO =
  "a designer and front-end developer studying computer engineering at UNT. mostly, i redesign websites so they're actually easy to use — and i can make pretty much anything else you can picture.";
export const NOW = "now — software engineering co-op @ givelify · pr chair @ nsbe · president @ herScript";

export const EXPERIENCE = [
  {
    title: "software engineering co-op", org: "givelify", dates: "aug 2026 — now", tag: "givelify · now",
    blurb: "design and build the front end of a new internal platform from the ground up.",
    tools: ["react", "figma", "git + github"],
  },
  {
    title: "software engineering intern", org: "givelify", dates: "may — aug 2026", tag: "givelify · summer '26",
    blurb: "redesigned and rebuilt the front end of an AI-powered internal platform.",
    tools: ["react", "figma", "git + github"],
  },
  {
    title: "graphic designer", org: "heritage christian church", dates: "jun 2018 — now", tag: "heritage · since '18",
    blurb: "design flyers, social posts and event visuals for the church.",
    tools: ["photoshop"],
  },
];
export const SCHOOL = "unt b.s. computer engineering · collin college a.s. computer science";
export const TOOLS: { name: string; mono: string; used: string }[] = [
  { name: "javascript", mono: "JS", used: "earthy's bad choices" },
  { name: "typescript", mono: "TS", used: "budget buddy · chatartifact builder" },
  { name: "c++", mono: "C++", used: "unt coursework" },
  { name: "html", mono: "<>", used: "every build" },
  { name: "css", mono: "{}", used: "bridgemind · earthy's" },
  { name: "react", mono: "Re", used: "givelify · budget buddy" },
  { name: "react native", mono: "RN", used: "bridgemind" },
  { name: "expo", mono: "Ex", used: "bridgemind" },
  { name: "vite", mono: "Vi", used: "this site" },
  { name: "git + github", mono: "Gt", used: "daily" },
  { name: "figma", mono: "Fg", used: "givelify · nsbe · this site" },
  { name: "photoshop", mono: "Ps", used: "heritage" },
  { name: "canva", mono: "Cv", used: "nsbe · herScript" },
];

export type GalleryPhoto = { file: string; alt: string; objectPosition?: string };

export const LEADERSHIP = [
  {
    org: "herScript", key: "herscript", meta: "unt nonprofit org · jun 2025 — now", chips: ["nonprofit", "40+ members"],
    caption: "workshops + events",
    slides: [
      [{ file: "herscript-2.webp", alt: "Bethany in a gray suit and red tie for the herCouncil photo shoot", objectPosition: "center 56%" }],
      [{ file: "herscript-1.webp", alt: "herCouncil poster introducing Bethany and the herScript leadership team" }],
      [
        { file: "herscript-3.webp", alt: "Group photo of attendees at herScript's Matcha Chat 2026", objectPosition: "center 75%" },
        { file: "herscript-4.webp", alt: "Bethany beside the Matcha Chat 2026 presentation screen", objectPosition: "center 65%" },
      ],
    ],
    roles: [
      { role: "president", dates: "jan 2026 — now", text: "set the org's direction, lead the exec board, build partnerships." },
      { role: "event coordinator", dates: "jun 2025 — jan 2026", text: "designed + ran workshops and events for 40+ members." },
    ],
  },
  {
    org: "NSBE", key: "nsbe", meta: "unt chapter · jan 2026 — now", chips: ["chapter", "pr + comms"],
    caption: "chapter events + recaps",
    slides: [
      [{ file: "nsbe-1.webp", alt: "Communications Zone poster featuring Bethany and the NSBE communications team" }],
      [{ file: "nsbe-2.webp", alt: "Bethany at an NSBE event wearing her green Public Relations Chair sweater" }],
      [{ file: "nsbe-3.webp", alt: "Bethany's individual portrait from the Communications Zone photo shoot" }],
    ],
    roles: [
      { role: "pr chair", dates: "jul 2026 — now", text: "social strategy + event promo that grows the chapter's visibility." },
      { role: "communications ambassador", dates: "jan — jul 2026", text: "flyers, graphics, recap videos + chapter photography." },
    ],
  },
];

type Award = {
  name: string;
  badge: string;
  event: string;
  text?: string;
  stack?: string[];
  frameRatio?: string;
  slides: GalleryPhoto[][];
};

export const AWARDS: Award[] = [
  {
    name: "BridgeMind", badge: "1st place", event: "hackathon",
    text: "an app connecting international students with culturally aware therapists + peers.", stack: ["react native", "expo", "css"],
    slides: [
      [{ file: "nsbe-hackathon-presentation.webp", alt: "Bethany beside the UNT NSBE Hack 2025 projection", objectPosition: "center 82%" }],
      [{ file: "nsbe-hackathon-team.webp", alt: "Overhead view of the team working together at the NSBE hackathon" }],
    ],
  },
  {
    name: "Earthy's Bad Choices", badge: "1st place", event: "hackathon · built in 4 hours", frameRatio: "4 / 3",
    text: "a sustainability sim showing how everyday choices hit the planet.", stack: ["typescript", "javascript", "css"],
    slides: [[{ file: "earthys-bad-choices-team.webp", alt: "The Earthy's Bad Choices team holding up circuit boards at the hackathon" }]],
  },
  {
    name: "Outstanding Chapter of the Year", badge: "chapter award", event: "UNT NSBE · Region 5",
    slides: [[{ file: "nsbe-outstanding-chapter.webp", alt: "Bethany holding the NSBE Outstanding Chapter award plaque" }]],
  },
];

/* ── WHAT I DO ─────────────────────────────────────────── */
export const OFFERS = [
  {
    key: "redesigns", num: "01", tab: "website redesigns", badge: "★ main", title: "website redesigns.",
    copy: "your site already exists — it's just not working for you. i find what's confusing, redesign it, then build it for real.",
    steps: ["look", "design", "build"], cta: "start a redesign →", topic: "a website redesign",
    link: { label: "see one i did →", href: "/work/portfolio-redesign" },
  },
  {
    key: "anything", num: "02", tab: "anything you can picture", badge: "also", title: "anything you can picture.",
    copy: "apps, flyers, social posts and event graphics. if it isn't a website redesign, ask anyway — i probably can.",
    steps: ["tell me", "i sketch it", "i make it"], cta: "send a request →", topic: "a request",
    link: { label: "see what i've made →", href: "/#work" },
  },
] as const;

export type DeviceKind = "laptop" | "phone" | "tablet" | "imac";

type ProjectScreen = { src: string; fullSrc?: string; alt: string; caption: string; detail?: string; focus?: "top" | "center"; chapter?: string };
type ProjectDesign = {
  title: string;
  rationale: string;
  colors: { name: string; hex: string }[];
  typography: { name: string; use: string; family?: string; sample: string; specimen?: string }[];
};

export type WorkProject = {
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  description: string;
  contribution?: string;
  tags: string[];
  display: "mobile" | "extension";
  challenge: { event: string; prompt: string };
  design: ProjectDesign;
  screens: [ProjectScreen, ProjectScreen, ...ProjectScreen[]];
  chapters: { title: string; body: string }[];
};

/* ── WORK ──────────────────────────────────────────────── */
export const WORK: WorkProject[] = [
  {
    slug: "bridgemind",
    name: "BridgeMind",
    kind: "student wellness app",
    tagline: "Mental health support for international students.",
    description: "helps international students find culturally aware counselors and connect with peers who understand their experience.",
    tags: ["react native", "expo"],
    display: "mobile",
    challenge: {
      event: "UNT NSBE Hackathon · Bytes Without Borders",
      prompt: "We took the cross-border theme into student wellness. Our challenge was to help an international student find a counselor who understands their language or cultural background when a standard directory gives them little to go on.",
    },
    design: {
      title: "Warm paper, clear signals",
      rationale: "A neutral paper base makes the app feel quieter. Blue marks the starting screens, while mint makes counselor discovery recognizable. The high-contrast ink and simple labels keep practical information easy to find.",
      colors: [{ name: "Paper", hex: "#E6DFD5" }, { name: "Ink", hex: "#141414" }, { name: "Onboarding blue", hex: "#8FBCF2" }, { name: "Counselor mint", hex: "#9FD6A6" }],
      typography: [
        { name: "Space Grotesk", use: "Wordmark and prominent names", family: "Space Grotesk", sample: "BridgeMind" },
        { name: "Space Mono", use: "Screen headings, labels, and copy", family: "Space Mono", sample: "Find support" },
      ],
    },
    screens: [
      { src: "/images/projects/bridgemind-clean-welcome.webp", alt: "BridgeMind welcome screen reading Support that speaks your language", caption: "A place to start", detail: "The welcome screen puts the promise of culturally aware support up front and keeps immediate help within reach." },
      { src: "/images/projects/bridgemind-clean-home.webp", alt: "BridgeMind home screen with a mood check-in and counselor suggestions", caption: "Start with a check-in", detail: "Students can name how they feel, then move into counseling or see who’s available for peer support.", focus: "center" },
      { src: "/images/projects/bridgemind-clean-matches.webp", alt: "BridgeMind counselor matches with filters for chat, video, and in-person visits", caption: "Find a counselor who fits", detail: "Profiles show languages, areas of support, and availability. Filters help students choose how they want to meet.", focus: "top" },
    ],
    chapters: [
      { title: "Finding someone who understands", body: "For an international student, a directory of names can leave the hardest questions unanswered. BridgeMind puts language, cultural context, and ways to meet into the search for support." },
      { title: "From check-in to a match", body: "The home screen starts with a mood check-in and gives students a path to counselor matches or peer support. The matches screen lets them narrow the options by how they’d prefer to meet." },
      { title: "What the prototype covers", body: "The Expo demo uses fictional counselor profiles and keeps activity on the device. It shows how discovery and peer connection could work in one app." },
    ],
  },
  {
    slug: "aimend",
    name: "AiMEND",
    kind: "browser extension prototype",
    tagline: "Water-use estimates for everyday AI prompts.",
    description: "makes the estimated water use of AI requests visible and suggests shorter prompts or a small local model when it can.",
    tags: ["react", "vite", "transformers.js"],
    display: "extension",
    challenge: {
      event: "NSBE AI Impact-A-Thon · Fall Regional Conference",
      prompt: "The brief asked us to use AI to tackle an environmental problem. We turned the question back on AI itself. Could we make a prompt’s estimated water cost visible and give people a lower-impact option while they write?",
    },
    design: {
      title: "Make the comparison easy to scan",
      rationale: "The demo uses a dark teal canvas for the dashboard. Aqua highlights the primary comparison, while mint and amber distinguish contributors to the estimate. Large numbers establish the reading order and compact labels explain what each number measures.",
      colors: [{ name: "Dashboard ink", hex: "#0E1B1B" }, { name: "Teal surface", hex: "#154349" }, { name: "Aqua", hex: "#65CDD0" }, { name: "Amber", hex: "#F3C478" }],
      typography: [
        { name: "UI sans-serif", use: "Panel headings and compact labels", sample: "Savings" },
        { name: "Large figures", use: "Comparison metrics and estimates", sample: "58%" },
      ],
    },
    screens: [
      {
        src: "/images/projects/aimend-clean-local.webp",
        fullSrc: "/images/projects/aimend-local-answer-full.webp",
        alt: "An AiMEND answer card with Use this and Ask AI anyway buttons",
        caption: "Answer a simple question locally",
        detail: "For a basic calculation, the extension can offer an answer on the device. The user can take it or send the question to the AI service.",
      },
      {
        src: "/images/projects/aimend-clean-prompt.webp",
        fullSrc: "/images/projects/aimend-trim-full.webp",
        alt: "A study-plan prompt with a tooltip suggesting a shorter version and a water-use estimate below",
        caption: "Trim a prompt before sending",
        detail: "The extension underlines filler and repeated phrases, estimates water use, and lets the user accept or ignore the suggested trim.",
      },
      {
        src: "/images/projects/aimend-clean-wallet.webp",
        fullSrc: "/images/projects/aimend-water-wallet-demo-full.webp",
        alt: "AiMEND Water Wallet showing usage, savings, and a prompt awaiting a lower-water time",
        caption: "Check the Water Wallet",
        detail: "The wallet shows estimated daily use and savings, along with prompts saved to send at a lower-water time.",
      },
      {
        src: "/images/projects/aimend-clean-developer.webp",
        fullSrc: "/images/projects/aimend-developer-full.webp",
        alt: "A developer editor flags a full sales dataset being included in every prompt",
        caption: "Catch expensive prompts in the editor",
        detail: "The developer view flags a full dataset being sent on every request and suggests passing a smaller set of rows.",
      },
      { src: "/images/projects/aimend-clean-dashboard.webp", fullSrc: "/images/projects/aimend-dashboard.webp", alt: "AiMEND savings dashboard with comparison charts and an explicit demo-data label", caption: "Compare estimated savings", detail: "The dashboard uses demo data to illustrate how a team could compare costs and see which changes contributed to savings." },
    ],
    chapters: [
      { title: "Show the cost at the point of use", body: "AiMEND explores how a browser extension could make the estimated water use of an AI request visible while someone is writing it. The Water Wallet gives that estimate a place the user can find again." },
      { title: "Offer a smaller next step", body: "The extension suggests edits and handles some simple requests on the device. The developer view carries that idea into the editor, where teams can catch costly requests before they ship." },
      { title: "What the prototype shows", body: "The figures in the dashboard are demo data. A production version would need to validate its estimates against the model and infrastructure handling each request." },
    ],
  },
  {
    slug: "doable",
    name: "Doable",
    kind: "volunteering app",
    tagline: "Volunteer opportunities that fit the time you have.",
    description: "matches people with volunteer opportunities based on the time they have, the causes they care about, and the skills they can offer.",
    contribution: "team lead · Hackathon 404",
    tags: ["react native", "expo", "typescript"],
    display: "mobile",
    challenge: {
      event: "Givelify Hackathon · Team 404",
      prompt: "How could we make volunteering feel as approachable as donating money? We focused on people who want to help and have limited time, but don’t know which opportunities will fit their availability or skills.",
    },
    design: {
      title: "A friendly way into volunteering",
      rationale: "Cream gives the mascots and bold headings room to stand out. Pink marks primary actions, and green anchors the welcome screen. The large headings keep each step focused on one decision.",
      colors: [{ name: "Cream", hex: "#FFF7EC" }, { name: "Ink", hex: "#13231B" }, { name: "Action pink", hex: "#F49BC1" }, { name: "Green", hex: "#5E9B72" }],
      typography: [
        { name: "Archivo Black", use: "Screen titles and headlines", sample: "Do good", specimen: "/images/projects/doable-archivo-specimen.webp" },
        { name: "Inter", use: "Actions, labels, and supporting copy", sample: "Find simple ways to help, solo or with your crew.", specimen: "/images/projects/doable-inter-specimen.webp" },
      ],
    },
    screens: [
      { src: "/images/projects/doable-clean-welcome.webp", alt: "Doable welcome screen reading Do good in the time you have", caption: "Start with what you can give", detail: "Doable welcomes people who want to help on their own or with a crew." },
      { src: "/images/projects/doable-clean-time.webp", alt: "Doable asking how much time the volunteer has available", caption: "Pick a realistic time window", detail: "Volunteers can start with as little as 15 minutes. The time they pick helps narrow the recommendations.", focus: "center" },
      { src: "/images/projects/doable-clean-matches.webp", alt: "Doable showing a shortlist of volunteering opportunities", caption: "Compare three matches", detail: "Each card shows the commitment, cause, and skills so a group can see what fits before choosing.", focus: "top" },
    ],
    chapters: [
      { title: "Make volunteering fit an open hour", body: "Doable starts with the time someone already has available. A short matching flow asks about interests and skills so browsing opportunities feels manageable." },
      { title: "Give people a shortlist", body: "The app shows three matches with enough information to compare them. Someone can choose an opportunity and add it to their calendar." },
      { title: "My role", body: "I led the Hackathon 404 team. The walkthrough shows the volunteer matching flow from our original app." },
    ],
  },
];

/* ── CASE STUDIES ──────────────────────────────────────── */
export const CAFE_LUNA = {
  title: "Café Luna",
  meta: "web redesign · food & drink · 6 weeks",
  summary: "A cosy café's site, rebuilt so people find the menu and order in two taps.",
  chips: ["lead designer", "figma · webflow", "+32% orders"],
  tabs: [
    { key: "research", label: "01 research", title: "research",
      body: "i watched regulars try to order on their phones. the menu was a pdf three clicks deep, the hours were in the footer, and the order button changed name on every page. people gave up and called." },
    { key: "design", label: "02 design", title: "design",
      body: "the old site buried the menu three clicks deep. i rebuilt the homepage around one job — see today's menu and order — with big tap targets, the hours up top, and a warm palette pulled from the café itself." },
    { key: "results", label: "03 results", title: "results",
      body: "online orders went up 32% in the first month. fewer phone calls asking for the hours, and the owner can update the menu herself in webflow." },
  ],
};

export const BUDGET_BUDDY = {
  title: "Budget Buddy",
  summary: "a budgeting app with a live dashboard: log what you spend in one tap and see where it went in five seconds.",
  tags: ["app", "react", "typescript", "firebase"],
  tabs: [
    { key: "problem", label: "the problem",
      body: "i kept losing track of small spends — coffee, rides, “just one thing”. every budgeting app i tried had twelve menus, wanted my bank login and made me feel guilty. i wanted to know where my money went in under five seconds, from my phone, without a spreadsheet." },
    { key: "fix", label: "the fix",
      body: "you don't think in categories, you think in moments. so logging starts with one tap — the amount — and the app guesses the rest from time and place. the dashboard shows just this month, in one calm chart, and syncs to every device the second you save." },
    { key: "build", label: "how i built it",
      body: "react + typescript on the front end, one component per card so the dashboard stays easy to change. firebase handles auth and live sync. i memoised the totals and eased every update so the numbers never jump." },
  ],
};
