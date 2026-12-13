import { IMAGES } from "./images";

export type BlogCategory = "AI" | "Design" | "Engineering" | "Growth" | "Product" | "Company";

export type ArticleAuthor = {
  name: string;
  role: string;
  avatar: string;
  bio: string;
};

export type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  quote?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  dateISO: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  tags: string[];
  author: ArticleAuthor;
  content: ArticleSection[];
};

const AUTHORS = {
  maya: {
    name: "Maya Chen",
    role: "Co-founder & CEO",
    avatar: IMAGES.avatarMaya,
    bio: "Maya writes about product strategy, calm leadership and building companies that last. She co-founded SaaSFlow in 2019.",
  },
  daniel: {
    name: "Daniel Foster",
    role: "Co-founder & CTO",
    avatar: IMAGES.avatarDaniel,
    bio: "Daniel leads engineering at SaaSFlow. He is happiest when a complex system becomes a simple interface.",
  },
  elena: {
    name: "Elena Rossi",
    role: "VP of Design",
    avatar: IMAGES.avatarElena,
    bio: "Elena leads the design system and brand experience at SaaSFlow. She believes good interfaces should feel quietly inevitable.",
  },
  marcus: {
    name: "Marcus Reed",
    role: "Head of Customer Success",
    avatar: IMAGES.avatarMarcus,
    bio: "Marcus helps teams get lasting value from SaaSFlow. He has spent a decade building customer-facing teams.",
  },
} satisfies Record<string, ArticleAuthor>;

export const BLOG_CATEGORIES = ["All", "AI", "Design", "Engineering", "Growth", "Product", "Company"] as const;
export type BlogFilter = (typeof BLOG_CATEGORIES)[number];

export const ARTICLES: Article[] = [
  {
    slug: "future-of-ai-in-web-development",
    title: "The future of AI in web development",
    excerpt:
      "AI is not replacing the craft of building for the web. It is changing where the craft happens — and what teams choose to care about.",
    category: "AI",
    date: "Feb 18, 2026",
    dateISO: "2026-02-18",
    readTime: "8 min read",
    image: IMAGES.neonWave,
    imageAlt: "Abstract violet and blue digital waves representing artificial intelligence",
    featured: true,
    tags: ["Artificial intelligence", "Engineering", "Product craft"],
    author: AUTHORS.daniel,
    content: [
      {
        id: "introduction",
        heading: "Introduction",
        paragraphs: [
          "Every generation of web development gets a new layer of abstraction. Frameworks replaced hand-written DOM manipulation. Design systems replaced one-off stylesheets. AI-assisted development is the next layer, and it is arriving faster than most teams expected.",
          "But the interesting question is not whether AI can write a component. It can. The interesting question is which decisions teams now get to spend their attention on when the mechanical parts get cheaper.",
        ],
      },
      {
        id: "from-autocomplete-to-collaboration",
        heading: "From autocomplete to collaboration",
        paragraphs: [
          "The first wave of coding assistants felt like a very fast autocomplete. Useful, occasionally brilliant, but still fundamentally reactive. The next wave behaves more like a collaborator: it reads context across a codebase, proposes a plan, and asks clarifying questions before it touches the code.",
          "For product teams, that shift is important. A collaborator can help interrogate requirements, not merely execute them. Designers and engineers can explore three versions of an interaction before lunch, then bring the strongest one to a real customer.",
        ],
        quote:
          "The goal is not to remove judgement from the process. It is to move judgement to the moments where it creates the most value.",
      },
      {
        id: "where-ai-genuinely-helps",
        heading: "Where AI genuinely helps teams",
        paragraphs: [
          "The strongest results show up in the unglamorous middle of the work: translating requirements into testable plans, summarising a long thread, generating an accessible empty state, or reviewing a pull request against a documented convention.",
        ],
        bullets: [
          "Scaffolding the repetitive parts of a feature so people can focus on edge cases.",
          "Turning a design token catalogue into consistent, reviewable component code.",
          "Writing and maintaining tests that would otherwise be postponed indefinitely.",
          "Helping every teammate understand a legacy area without a six-hour archaeology session.",
        ],
      },
      {
        id: "designing-for-trust",
        heading: "Designing for trust and accountability",
        paragraphs: [
          "AI output needs the same things human output needs: a clear owner, a review path and a way to undo a mistake. Teams that skip this step do not move faster. They create a larger surface area of ambiguous code and invisible decisions.",
          "At SaaSFlow, we treat prompts and generated artifacts as drafts. A person signs off. The pull request still has a rationale. The design still has a named decision. Trust comes from traceability, not from pretending the model was never involved.",
        ],
        bullets: [
          "Keep generated changes small enough to review with confidence.",
          "Document the intent of an automation, not just its configuration.",
          "Give every AI-assisted feature a graceful human fallback.",
          "Measure outcomes customers care about, not lines of code produced.",
        ],
      },
      {
        id: "what-to-build-next",
        heading: "What to build next",
        paragraphs: [
          "The teams that benefit most will be the ones that invest in clarity: clear constraints, clear design systems, clear tests. AI magnifies the quality of the environment it works inside. Ambiguity in, ambiguity out.",
          "So the most valuable skill is not prompt cleverness. It is the ability to describe a good outcome, create a safe feedback loop and know when a human should step in. Those are senior skills, and they are becoming more visible than ever.",
        ],
      },
    ],
  },
  {
    slug: "react-patterns-for-calm-interfaces",
    title: "10 React patterns for calmer interfaces",
    excerpt:
      "A practical collection of component and state patterns that make complex frontends feel predictable, fast and quietly polished.",
    category: "Engineering",
    date: "Feb 09, 2026",
    dateISO: "2026-02-09",
    readTime: "7 min read",
    image: IMAGES.purpleStreak,
    imageAlt: "Purple and blue streaks of light moving across a dark background",
    tags: ["React", "Frontend", "Interaction design"],
    author: AUTHORS.daniel,
    content: [
      {
        id: "why-calm",
        heading: "Why calm is an engineering outcome",
        paragraphs: [
          "A calm interface is not an interface with fewer features. It is one where the next expected thing happens. Interactions are predictable, loading states are honest, and a change in one place does not surprise the user somewhere else.",
          "That experience is usually the result of small architectural decisions, repeated consistently. Here are the patterns we return to most often inside SaaSFlow.",
        ],
      },
      {
        id: "patterns",
        heading: "The patterns that do the heavy lifting",
        paragraphs: [
          "Start by letting the URL hold navigational state. Filter, page and active tab belong in the query string so they survive a refresh and can be shared. Local state is for temporary interaction, not for location.",
          "Then keep derived data derived. If a list can be filtered and sorted from a source array, do not store the filtered result separately. One source of truth removes an entire category of stale-UI bugs.",
        ],
        bullets: [
          "Prefer composition over prop drilling for layout-level concerns.",
          "Keep motion meaningful, short and optional for reduced-motion users.",
          "Use semantic buttons even when a link looks like a button.",
          "Encode validation rules once and reuse them across the form.",
          "Design loading, empty, error and success states at the same time.",
        ],
        quote: "A component is finished when its least exciting state feels considered.",
      },
      {
        id: "putting-it-together",
        heading: "Putting it together",
        paragraphs: [
          "You do not need a grand abstraction to build a polished product. You need a handful of patterns applied with discipline and a willingness to make the ordinary path feel effortless.",
          "Next time a screen feels noisy, look for duplicated state, unclear ownership, or an interaction that changes something the user cannot see. The fix is often smaller than it first appears.",
        ],
      },
    ],
  },
  {
    slug: "design-systems-that-scale",
    title: "Design systems that scale with your team",
    excerpt:
      "Tokens, primitives and documentation are only half the story. A useful design system also has a decision-making rhythm.",
    category: "Design",
    date: "Jan 28, 2026",
    dateISO: "2026-01-28",
    readTime: "6 min read",
    image: IMAGES.spheres,
    imageAlt: "Rows of glowing purple spheres in an abstract pattern",
    tags: ["Design systems", "UI", "Collaboration"],
    author: AUTHORS.elena,
    content: [
      {
        id: "the-system-is-not-the-library",
        heading: "The system is not the library",
        paragraphs: [
          "A component library is evidence of a design system, not the system itself. The real system is the shared agreement about how decisions get made: what a primary action means, when a border earns its place, and how much motion supports comprehension.",
          "Without that agreement, teams maintain a beautiful library and still produce a fragmented product. With it, even a small library can feel coherent across dozens of screens.",
        ],
      },
      {
        id: "start-with-semantics",
        heading: "Start with semantics, not hex codes",
        paragraphs: [
          "Name tokens after their job: surface, muted text, line, brand. A semantic layer lets you tune dark mode without touching half the product, and it lets new teammates reason about the interface immediately.",
          "Primitive tokens still matter — a fixed palette keeps contrast consistent. But product code should mostly reach for semantic names that describe intent rather than a specific shade.",
        ],
        bullets: [
          "Document the problem a component solves before its API.",
          "Give every interactive state a visible, accessible treatment.",
          "Make the default path the safest path.",
          "Audit real screens, not just the component gallery.",
        ],
      },
      {
        id: "a-rhythm-for-change",
        heading: "A rhythm for change",
        paragraphs: [
          "Systems decay when change is either impossible or invisible. Set a lightweight rhythm: a weekly review for new patterns, a monthly cleanup, a changelog everyone can read. The cadence matters more than the ceremony.",
          "Most importantly, make contributing easy. The designers and engineers closest to the customer should be able to improve the system without fighting it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-read-a-saas-dashboard",
    title: "How to read a SaaS analytics dashboard",
    excerpt:
      "A simple framework for moving from what happened to why it matters — without drowning in a wall of charts.",
    category: "Product",
    date: "Jan 19, 2026",
    dateISO: "2026-01-19",
    readTime: "6 min read",
    image: IMAGES.neonArt,
    imageAlt: "Vibrant abstract digital artwork with neon purple and orange accents",
    tags: ["Analytics", "Metrics", "Decision-making"],
    author: AUTHORS.maya,
    content: [
      {
        id: "begin-with-the-question",
        heading: "Begin with the question",
        paragraphs: [
          "A dashboard without a question is decoration. Before opening a report, write down the decision you are trying to make. That one sentence determines the metric, the time window and the segment that belong on the screen.",
          "This sounds obvious, but most dashboard sprawl comes from building charts for every possible question rather than a few genuinely important ones.",
        ],
      },
      {
        id: "the-three-layers",
        heading: "The three layers of a useful metric",
        paragraphs: [
          "Start at the outcome layer: revenue, retention, activation. Then look at the driver layer: which behaviour or segment moved it. Finally, inspect the context layer: seasonality, a release, a pricing change.",
        ],
        bullets: [
          "Outcome metrics tell you whether the business is healthy.",
          "Driver metrics tell you where to investigate.",
          "Context protects you from confidently explaining noise.",
          "A benchmark turns a number into a judgement.",
        ],
        quote: "The best dashboard is not the one with the most data. It is the one that makes the next question obvious.",
      },
      {
        id: "make-it-a-conversation",
        heading: "Make it a conversation",
        paragraphs: [
          "Numbers become valuable when a team discusses them with curiosity rather than defensiveness. Ask what would have to be true for this trend to be misleading. Ask who is missing from the average.",
          "Over time, that habit becomes a culture: evidence-led, open to correction and focused on the customer rather than the chart.",
        ],
      },
    ],
  },
  {
    slug: "shipping-features-without-burnout",
    title: "Shipping features without the burnout",
    excerpt:
      "A more sustainable release rhythm for small product teams, built around smaller bets, clearer scopes and honest capacity.",
    category: "Product",
    date: "Jan 08, 2026",
    dateISO: "2026-01-08",
    readTime: "5 min read",
    image: IMAGES.teamCollab,
    imageAlt: "A creative team collaborating around laptops in a bright modern office",
    tags: ["Product management", "Teams", "Sustainability"],
    author: AUTHORS.maya,
    content: [
      {
        id: "the-cost-of-always-shipping",
        heading: "The cost of always shipping",
        paragraphs: [
          "Speed is not a strategy on its own. Teams that ship constantly without a rhythm for reflection eventually ship the same problems in different wrappers. The backlog grows, the energy drops, and quality becomes someone else's job.",
          "A healthier release rhythm starts with admitting that attention is finite. Every new commitment is a choice not to finish something else.",
        ],
      },
      {
        id: "smaller-bets",
        heading: "Make smaller, clearer bets",
        paragraphs: [
          "A feature is easier to finish when its outcome is specific. Replace “improve onboarding” with “help a new team connect their first data source in under four minutes.” The second version has a scope, a success signal and a natural end.",
        ],
        bullets: [
          "Define the customer moment, not only the interface to build.",
          "Write the release note before the specification.",
          "Keep one team on one meaningful outcome at a time.",
          "Schedule the follow-up before calling the launch complete.",
        ],
      },
      {
        id: "protect-the-recovery",
        heading: "Protect the recovery",
        paragraphs: [
          "Momentum after a launch is not free. Build a recovery window into the plan: a week for feedback, fixes and documentation, with no new feature expected from the same people.",
          "The teams with the most reliable output are rarely the ones working the longest. They are the ones who remove ambiguity early and leave enough room to do the work properly.",
        ],
      },
    ],
  },
  {
    slug: "a-culture-of-thoughtful-feedback",
    title: "Building a culture of thoughtful feedback",
    excerpt:
      "Feedback is not a performance review event. It is a daily practice of making the work, and the people doing it, better.",
    category: "Company",
    date: "Dec 18, 2025",
    dateISO: "2025-12-18",
    readTime: "5 min read",
    image: IMAGES.strategy,
    imageAlt: "Colleagues discussing ideas around a table with a laptop",
    tags: ["Culture", "Leadership", "Remote work"],
    author: AUTHORS.marcus,
    content: [
      {
        id: "specific-beats-generic",
        heading: "Specific beats generic",
        paragraphs: [
          "“Great job” is kind, but it is hard to learn from. Specific feedback names the observable behaviour and its impact: “The way you summarised the trade-offs helped the team make a decision in ten minutes.”",
          "The same is true for constructive feedback. Point to the work, describe the effect, and make the invitation to change explicit. No mind reading, no personality verdicts.",
        ],
      },
      {
        id: "build-the-container",
        heading: "Build the container",
        paragraphs: [
          "People offer honest feedback when they feel safe doing so and when they know the process will be taken seriously. That container is built through small behaviours: the founder who says thank you for a challenge, the manager who follows up on a suggestion, the team that makes time to debrief.",
        ],
        bullets: [
          "Ask for feedback before you need it.",
          "Separate the person from the draft.",
          "Close the loop publicly when a suggestion changes a decision.",
          "Make it normal to say “I was wrong about that.”",
        ],
        quote: "Candour without care is just noise. Care without candour is just comfort.",
      },
      {
        id: "feedback-in-practice",
        heading: "Feedback in practice",
        paragraphs: [
          "A weekly fifteen-minute team reflection can be more useful than an annual engagement survey. Ask what worked, what did not, and what one thing we will try next. Keep notes, then act.",
          "Over a year, those small loops compound into something rare: a team that trusts its own ability to improve.",
        ],
      },
    ],
  },
  {
    slug: "complete-guide-to-product-led-growth",
    title: "The complete guide to product-led growth",
    excerpt:
      "What product-led growth actually means, the signals that matter, and the unglamorous work that makes self-serve succeed.",
    category: "Growth",
    date: "Dec 04, 2025",
    dateISO: "2025-12-04",
    readTime: "9 min read",
    image: IMAGES.pinkLights,
    imageAlt: "Pink and violet light streaks in a dark abstract composition",
    tags: ["Growth", "PLG", "Onboarding"],
    author: AUTHORS.maya,
    content: [
      {
        id: "the-short-version",
        heading: "The short version",
        paragraphs: [
          "Product-led growth is a model where the product itself drives acquisition, activation, retention and expansion. Marketing brings people to a clear promise; the product proves it quickly; the customer decides to stay because the value is real.",
          "It is not simply a free tier and a self-serve button. A generous plan with no path to value is just a free product. PLG is a loop between product experiences and the metrics those experiences move.",
        ],
      },
      {
        id: "the-loop",
        heading: "Design the full loop",
        paragraphs: [
          "Start with the value moment: the first time a customer genuinely feels the benefit. Everything before it is friction to remove, and everything after it is a habit to strengthen. Most onboarding problems are actually clarity problems about that single moment.",
        ],
        bullets: [
          "Define one activation metric, not twelve.",
          "Instrument the path from signup to first value.",
          "Make collaboration a natural part of the trial, not a paid gate.",
          "Let usage-based signals drive timely, human offers.",
          "Retention is the first growth metric; acquisition is the amplifier.",
        ],
      },
      {
        id: "common-traps",
        heading: "Three common traps",
        paragraphs: [
          "The first trap is copying a famous pricing page without understanding why it works. The second is optimising acquisition before activation, filling a bucket that still leaks. The third is treating product analytics as a scoreboard rather than a source of questions.",
          "The fix in all three cases is the same: know the moment your customer gets value, then make every team responsible for reaching it faster.",
        ],
      },
      {
        id: "measure-what-matters",
        heading: "Measure what compounds",
        paragraphs: [
          "Weekly active teams, time to value, expansion from genuine usage and cohort retention are more useful than a single blended growth percentage. They tell you where the loop works and where it needs care.",
          "Product-led growth is ultimately a promise: we will show value before we ask for trust. Keep that promise and the numbers tend to follow.",
        ],
      },
    ],
  },
  {
    slug: "micro-interactions-that-feel-expensive",
    title: "Micro-interactions that feel expensive",
    excerpt:
      "Motion is not decoration. A few deliberate transitions can make an interface feel considered, responsive and alive.",
    category: "Design",
    date: "Nov 21, 2025",
    dateISO: "2025-11-21",
    readTime: "6 min read",
    image: IMAGES.neonTrails,
    imageAlt: "Long-exposure neon light trails against a dark background",
    tags: ["Motion", "Interaction", "Craft"],
    author: AUTHORS.elena,
    content: [
      {
        id: "the-feeling-of-quality",
        heading: "The feeling of quality",
        paragraphs: [
          "Premium interfaces share a certain rhythm. Buttons respond immediately. Panels appear from somewhere rather than blinking into existence. A changed value settles into place. None of these moments call attention to themselves; together they shape how trustworthy a product feels.",
          "The temptation is to add motion everywhere. The better approach is to spend it where it carries meaning: state changes, spatial relationships and feedback.",
        ],
      },
      {
        id: "three-tiers",
        heading: "Three tiers of motion",
        paragraphs: [
          "Use the fastest tier for direct input feedback, around 100–150ms. Use a medium tier for expanding panels and toggles, around 180–260ms. Reserve longer, more expressive motion for entrances and page-level transitions, and never block the user's next action.",
        ],
        bullets: [
          "Animate transform and opacity for smooth, inexpensive performance.",
          "Respect prefers-reduced-motion without removing functionality.",
          "Keep easing consistent across similar actions.",
          "Let content settle; avoid indefinite movement near reading areas.",
        ],
        quote: "Great motion should be almost invisible in the moment and unmistakable in the memory.",
      },
      {
        id: "a-small-checklist",
        heading: "A small checklist",
        paragraphs: [
          "Does the transition explain what changed? Can it be interrupted? Would the screen still be clear without it? If the answers are yes, yes and yes, you are probably using motion as a design material rather than a garnish.",
        ],
      },
    ],
  },
  {
    slug: "privacy-first-analytics",
    title: "Inside our approach to privacy-first analytics",
    excerpt:
      "Collect less, explain more. A practical look at the product analytics principles we use to build customer trust.",
    category: "Engineering",
    date: "Nov 07, 2025",
    dateISO: "2025-11-07",
    readTime: "7 min read",
    image: IMAGES.lightWaves,
    imageAlt: "Abstract waves of purple and blue light on a dark background",
    tags: ["Privacy", "Security", "Analytics"],
    author: AUTHORS.daniel,
    content: [
      {
        id: "data-minimisation",
        heading: "Start with data minimisation",
        paragraphs: [
          "The safest data is the data you never collect. Before adding a field to an event, ask what decision it enables and whether the same insight can be produced with a less sensitive record.",
          "This practice improves products as well as privacy. Smaller events are easier to understand, cheaper to process and less likely to become an accidental liability later.",
        ],
      },
      {
        id: "transparency-by-default",
        heading: "Transparency by default",
        paragraphs: [
          "Customers should be able to see what is collected, why, and how long it is kept. That transparency belongs in the product, not buried in a policy page. Clear language beats legal completeness.",
        ],
        bullets: [
          "Use explicit field-level documentation for events.",
          "Give admins visible retention and export controls.",
          "Encrypt data in transit and at rest.",
          "Make deletion a first-class, reliable workflow.",
        ],
      },
      {
        id: "security-as-a-habit",
        heading: "Security as a habit",
        paragraphs: [
          "Good security is a series of ordinary habits: least-privilege access, reviewed migrations, audited dependencies and an incident process that people have actually rehearsed.",
          "We do not treat these as enterprise add-ons. They are the minimum bar for asking a team to put its operating data in our care.",
        ],
      },
    ],
  },
];

export const FEATURED_ARTICLE = ARTICLES.find((article) => article.featured) ?? ARTICLES[0];

export const getArticleBySlug = (slug?: string) => ARTICLES.find((article) => article.slug === slug);

export const getRelatedArticles = (current: Article, limit = 3) => {
  const sameCategory = ARTICLES.filter(
    (article) => article.slug !== current.slug && article.category === current.category,
  );
  const others = ARTICLES.filter(
    (article) => article.slug !== current.slug && article.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
};
