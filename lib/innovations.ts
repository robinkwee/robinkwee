export interface Innovation {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  href: string;
  status: 'Active' | 'Scaling' | 'Building';
  whoItDelights: string;
  theProblem: string;
  theSystem: string;
  milestones: string[];
}

/**
 * Single source of truth for shipped ventures & systems displayed on /innovations.
 * Updated continuously as real-world proof and milestones land.
 */
export const INNOVATIONS: Innovation[] = [
  {
    slug: 'peopledrivenai',
    name: 'PeopleDrivenAI',
    category: 'AI × Business Operations',
    tagline: 'The AI translation layer for Filipino business.',
    href: 'https://peopledrivenai.org',
    status: 'Scaling',
    whoItDelights:
      'Business owners and frontline teams who want the leverage of AI without losing the human warmth that built their company.',
    theProblem:
      'Most AI tools are built for Silicon Valley knowledge workers, leaving physical-world operators in Southeast Asia drowning in manual spreadsheets, fragmented WhatsApp threads, and generic software that never fits how their team actually works.',
    theSystem:
      'Custom AI workflows, operational portals, and human-in-the-loop agents tailored to Filipino enterprises — translating messy real-world operations into fast, reliable systems.',
    milestones: [
      'Deployed production AI portals and workflow automation for Philippine client operations.',
      'Built internal marketing and operations agent pipelines in PDAI Lab.',
    ],
  },
  {
    slug: 'digitalnuvo',
    name: 'DigitalNuvo',
    category: 'AI × Ecommerce & Practice Ops',
    tagline: 'AI systems that run your practice and commerce operations.',
    href: 'https://digitalnuvo.com/',
    status: 'Active',
    whoItDelights:
      'Practitioners, operators, and commerce teams who would rather spend their energy serving customers than chasing admin work.',
    theProblem:
      'Growing practices and distribution businesses hit an operational ceiling where every new customer adds linear manual overhead — scheduling, follow-ups, inventory, and reporting.',
    theSystem:
      'Automated operational pipelines that absorb repetitive coordination so teams can deliver faster, more personal service at scale.',
    milestones: [
      'Live client automation deployments across healthcare and commerce workflows.',
      'Continuous iteration on agentic back-office tooling.',
    ],
  },
  {
    slug: 'prosmash',
    name: 'PROSMASH',
    category: 'Sports Infrastructure',
    tagline: 'Padel clubs in Makati & Alabang built software-first from day one.',
    href: 'https://prosmash.ph/',
    status: 'Scaling',
    whoItDelights:
      'Players stepping onto a court for the first time and regulars looking for a vibrant, welcoming community in Metro Manila.',
    theProblem:
      'Sports clubs traditionally run on clipboards, manual booking messages, and disconnected inventory — creating friction for players and blind spots for operators.',
    theSystem:
      'Full-stack padel club infrastructure combining physical courts with custom software for playmaking, inventory tracking, vendor portals, retail, and investor reporting.',
    milestones: [
      'Operating physical padel club locations in Makati and Alabang.',
      'Shipped internal suite: Playmaker, Shop, Inventory Tracker, Vendor Portal, and Investor Dashboard.',
    ],
  },
  {
    slug: 'padel-league-ph',
    name: 'Padel League PH',
    category: 'Community & Competition',
    tagline: 'The community and competitive layer for padel in the Philippines.',
    href: 'https://padelph.com/',
    status: 'Active',
    whoItDelights:
      'Competitive and social players across the Philippines who want fair matchups, real community, and a reason to keep showing up.',
    theProblem:
      'New sports stall without an organized competitive ladder and social fabric that turns casual first-timers into lifelong players.',
    theSystem:
      'Structured leagues, player rankings, and community tournaments designed to make padel the most social, accessible racket sport in the country.',
    milestones: [
      'Organized recurring competitive leagues and community events across Metro Manila.',
      'Growing national player ranking and matchmaking foundation.',
    ],
  },
];
