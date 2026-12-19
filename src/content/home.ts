export const services = [
  { name: 'AI Audits', description: 'We map your workflows and identify exactly where AI can save you the most time and money.' },
  { name: 'AI Workforce agents', description: 'Custom AI agents that handle your sales, support, and operations around the clock.', mobileDescription: 'Custom AI agents that handle your sales, support, and operations.' },
  { name: 'AI Voice agents', description: 'AI-powered voice agents that answer calls, qualify leads, and book appointments automatically.' },
  { name: 'Agentic workflows', description: 'We connect your tools and build multi-step AI workflows that run and act on your behalf.', mobileDescription: 'We connect your tools and build AI workflows that run and act on your behalf.' },
];

export const process = [
  { name: 'Discover', description: 'We map your workflows and find where AI creates the most impact.' },
  { name: 'Build', description: 'We design and deploy the AI agent or workflow that fits your business.' },
  { name: 'Operate', description: 'We monitor, optimize, and improve your agent after launch.' },
];

export const achievements = [
  {
    category: 'Commerce',
    claims: [
      ['Rail', 'automated 94% of customer support.'],
      ['Ipsum', 'cut order processing from 12 min to 45s.'],
      ['Leap', 'saw a 3.2x increase in leads.'],
    ],
  },
  {
    category: 'Finance',
    claims: [
      ['Bolt', 'reduced compliance reviews by 71%.'],
      ['Epic', 'automated 1,500 monthly invoices.'],
      ['Granite', 'now onboards clients 4x faster.'],
    ],
  },
  {
    category: 'Real estate',
    claims: [
      ['Hourglass', 'qualifies 435 leads monthly with voice agents.'],
      ['Lightbox', 'cut response time to 4s.'],
      ['Horizon', 'saves 34 hrs/week using agentic workflows.'],
    ],
  },
  {
    category: 'Healthcare',
    claims: [
      ['Catalog', 'books 375 appointments weekly using voice agents.'],
      ['Norse', 'cut patient intake to 3 min.'],
      ['CoreOS', 'cut admin costs by 62% after an AI audit.'],
    ],
  },
];

export const security = [
  { title: 'Your data stays yours.', description: 'Encrypted, nationally hosted, and never used for training.' },
  { title: 'Humans approve what matters.', description: 'Refunds, contracts and emails wait for you.' },
  { title: 'Every action on the record.', description: 'Logged and reviewable in real time.' },
];

export const plans = [
  {
    name: 'Discover', price: 5000, unit: '/once',
    features: [
      ['Workflow audit across your team'],
      ['Opportunity map of AI use cases', 'Every task where AI could help, ranked by impact and effort.'],
      ['ROI and time-savings model'],
      ['Prioritized build roadmap'],
      ['Fixed price, no commitment', 'One price for the full audit. No retainer and no obligation to build with us.'],
    ],
  },
  {
    name: 'Build', price: 35000, unit: '/project',
    features: [
      ['One agent or workflow, live'],
      ['Integrations with your tools'],
      ['Guardrails and human handoff', "Clear limits on what the agent may do, and a person takes over when it’s unsure."],
      ['Team training and documentation'],
      ['30 days of launch support', 'For 30 days after launch we fix issues and tune behavior at no extra cost.'],
    ],
  },
  {
    name: 'Operate', price: 3000, annualPrice: 30000, unit: '/month',
    features: [
      ['24/7 monitoring and alerts', 'We watch every run and get alerted the moment something fails.'],
      ['Monthly performance reviews'],
      ['Prompt and model tuning', 'We keep refining prompts and switch models when a better or cheaper one ships.'],
      ['New use cases added over time'],
      ['Cancel anytime'],
    ],
  },
];

export const dataLayers = [
  { name: 'Roots', description: 'Agents plug into the tools you already use. No migration, no new apps.' },
  { name: 'Models', description: 'Every task is routed to the model that handles it best. No lock-in, no guesswork.' },
  { name: 'Agents', description: 'Agents work around the clock and hand off to your team when it matters.' },
];

export const reviews = [
  {
    company: 'Leap', logo: 'leap', image: 'priya', name: 'Priya Shah', role: 'Head of growth',
    quote: "We were losing leads to slow response times. Falak's AI SDR now qualifies everything instantly, and our team only talks to ready buyers.",
  },
  {
    company: 'Lightbox', logo: 'lightbox', image: 'lightbox-author', name: 'Marcus Reijn', role: 'Broker',
    quote: "In real estate, speed wins deals. Falak's voice agent answers every inquiry instantly. We've booked more showings than ever.",
  },
  {
    company: 'Radius', logo: 'radius', image: 'elena', name: 'Elena Voss', role: 'Head of operations',
    quote: "Falak's audit found bottlenecks we didn't know existed. Their workflow now runs our entire onboarding without manual steps.",
  },
  {
    company: 'Rail', logo: 'rail-outline', image: 'rail-author', name: 'Daniel Cho', role: 'CX Lead',
    quote: "Our support inbox was drowning us. Falak's agent now resolves most tickets on its own. Our team finally has room to breathe.",
  },
];

export const questions = [
  {
    question: 'What exactly do you offer?',
    answer: 'We offer four things: AI audits to find where automation has the highest impact, AI workforce agents that handle real tasks like sales or support, AI voice agents for calls and bookings, and agentic workflows that connect your tools into one automated process. Every engagement starts with figuring out which of these actually moves the needle for you.',
  },
  {
    question: 'How long does it take to see results?',
    answer: 'Most engagements go from kickoff to a working solution in 2 to 4 weeks. We start with a short Discover phase, an AI audit that maps where automation has the highest impact, then move into Build, where we design and deploy the agent or workflow that fits.',
  },
  {
    question: 'Do I need any technical knowledge to work with you?',
    answer: 'No. We handle the entire process, from auditing your workflows to writing every line of logic to connecting everything with your existing tools. You just need to know where your team is losing time.',
  },
  {
    question: 'What happens after launch?',
    answer: "That's the Operate phase. We monitor performance, fine-tune agents and workflows as they encounter new situations, and continuously improve them based on real usage. Nothing we build sits static.",
  },
  {
    question: "What if I'm not sure what my business actually needs?",
    answer: "That's exactly what our Discover phase is for. We run an AI audit across your workflows, identify whether an agent, a voice system, or an automated workflow fits best, and give you a clear roadmap before you commit to anything.",
  },
];
