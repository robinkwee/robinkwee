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
    tagline: 'Practical AI for Filipino businesses.',
    href: 'https://peopledrivenai.org',
    status: 'Scaling',
    whoItDelights:
      'Business owners and staff who want less manual busywork without losing the personal feel their customers come back for.',
    theProblem:
      'Most AI tools are built for US tech teams. Meanwhile, local companies run on spreadsheets, Viber, and WhatsApp, and off-the-shelf software rarely fits how they actually operate.',
    theSystem:
      "Custom portals, workflow tools, and AI assistants built around each team's real day-to-day process.",
    milestones: [
      'Running live AI portals and internal workflow tools for client operations in the Philippines.',
      'Building and testing marketing and ops agents inside PDAI Lab.',
    ],
  },
  {
    slug: 'digitalnuvo',
    name: 'DigitalNuvo',
    category: 'AI × Ecommerce & Practice Ops',
    tagline: 'AI systems that take admin work off your plate.',
    href: 'https://digitalnuvo.com/',
    status: 'Active',
    whoItDelights:
      "Clinic owners, practitioners, and ecommerce teams who'd rather spend their day with customers than chasing follow-ups and spreadsheets.",
    theProblem:
      'Once a practice or online store grows past a certain size, every new customer adds more manual coordination: booking, reminders, stock checks, and reporting.',
    theSystem:
      'Simple automated workflows that handle the repetitive follow-up and back-office tracking in the background.',
    milestones: [
      'Deployed live workflow automations across healthcare practices and ecommerce ops.',
      'Actively refining back-office tools based on daily team feedback.',
    ],
  },
  {
    slug: 'prosmash',
    name: 'PROSMASH',
    category: 'Sports Infrastructure',
    tagline: 'Padel clubs in Makati and Alabang, built with software from day one.',
    href: 'https://prosmash.ph/',
    status: 'Scaling',
    whoItDelights:
      'First-time players who just want a fun game and regulars looking for a great community in Metro Manila.',
    theProblem:
      'Most sports clubs still run on clipboards, chat messages, and manual booking sheets, which makes booking frustrating for players and messy for staff.',
    theSystem:
      'Real courts paired with our own software for matchmaking, shop sales, inventory, vendors, and investor reporting.',
    milestones: [
      'Running padel clubs in Makati and Alabang.',
      'Built our own internal tools: Playmaker, Shop, Inventory Tracker, Vendor Portal, and Investor Dashboard.',
    ],
  },
  {
    slug: 'padel-league-ph',
    name: 'Padel League PH',
    category: 'Community & Competition',
    tagline: 'Leagues, rankings, and community for padel players in the Philippines.',
    href: 'https://padelph.com/',
    status: 'Active',
    whoItDelights:
      'Social and competitive players who want fair games, new playing partners, and a reason to come back every week.',
    theProblem:
      'A new sport only sticks when players can easily find people at their level and have fun competing.',
    theSystem:
      'Organized leagues, player ratings, and local tournaments that turn casual drop-ins into regulars.',
    milestones: [
      'Running regular leagues and community tournaments across Metro Manila.',
      'Building out local player rankings and level-based matchmaking.',
    ],
  },
];
