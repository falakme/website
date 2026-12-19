export type CaseStudy = {
  slug: string;
  company: string;
  title: string;
  about: string;
  facts: [string, string][];
  summary: string;
  quote: { quote: string; name: string; role: string; image: string };
  sections: { title: string; paragraphs: string[]; chart?: boolean }[];
  chart: { title: string; ticks: string[]; labels: string[]; values: number[] };
};

export const caseStudies: CaseStudy[] = [
  {
    "slug": "granite",
    "company": "Granite",
    "title": "Granite now onboards clients 4x faster.",
    "about": "Granite is a wealth management firm guiding high-net-worth clients through complex financial decisions.",
    "facts": [
      [
        "Industry",
        "Financial services"
      ],
      [
        "Company size",
        "200-500 employees"
      ],
      [
        "Founded",
        "2014"
      ],
      [
        "Amount raised",
        "$137M"
      ]
    ],
    "summary": "Granite is a financial services firm handling high-touch client onboarding with heavy compliance requirements. Manual document collection and verification was creating weeks of delay. We deployed an agentic workflow that now onboards clients 4x faster.",
    "quote": {
      "quote": "Our onboarding process was our first impression, and it was a slow, frustrating one. We were losing momentum with clients before we'd even started.",
      "name": "Elena Voss",
      "role": "Head of Operations",
      "image": "elena"
    },
    "sections": [
      {
        "title": "Where it started",
        "paragraphs": [
          "Onboarding a new client at Granite meant collecting dozens of documents, verifying identity, running compliance checks, and manually keying everything into three separate systems. The process took an average of 18 days from signed agreement to active account, and a large share of that time was pure waiting, waiting for documents to be chased, waiting for compliance sign-off, waiting for someone to have a free hour to process the file. Clients were growing impatient before they'd even had their first real interaction with the platform."
        ]
      },
      {
        "title": "Where we looked",
        "paragraphs": [
          "An AI audit of Granite's onboarding pipeline found that most of the 18-day timeline wasn't spent on judgment calls, it was spent on document chasing, manual data entry, and waiting for the next available compliance reviewer. The actual decision-making steps took a fraction of the total time."
        ]
      },
      {
        "title": "What we built",
        "paragraphs": [
          "We designed an agentic workflow that automates the entire onboarding pipeline end to end. The agent requests and validates required documents from clients automatically, cross-checks identity and compliance data against Granite's regulatory requirements, flags anything that needs human review, and pre-populates all three internal systems the moment a file is approved. Compliance officers now only see files that are complete and ready for a final decision, not partially filled folders waiting on missing paperwork."
        ]
      },
      {
        "title": "What changed",
        "paragraphs": [
          "Average onboarding time dropped from 18 days to 4.3 days, a 4x improvement. Compliance reviewers now spend their time making decisions instead of chasing documents, and Granite's client satisfaction scores for onboarding rose from 68% to 94%."
        ],
        "chart": true
      },
      {
        "title": "What's next for Granite",
        "paragraphs": [
          "Granite is now exploring a second agent to handle ongoing compliance monitoring for existing clients, extending the same automation logic beyond the initial onboarding period."
        ]
      }
    ],
    "chart": {
      "title": "Onboarding time (days)",
      "ticks": [
        "0",
        "5",
        "10",
        "15",
        "20"
      ],
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "values": [
        18.0,
        18.0,
        17.0,
        15.0,
        12.0,
        9.0,
        7.0,
        5.5,
        4.5,
        4.3
      ]
    }
  },
  {
    "slug": "rail",
    "company": "Rail",
    "title": "How Rail automated 94% of support.",
    "about": "Rail is a direct-to-consumer brand selling everyday home essentials across three European markets.",
    "facts": [
      [
        "Industry",
        "E-commerce"
      ],
      [
        "Company size",
        "50-200 employees"
      ],
      [
        "Founded",
        "2019"
      ],
      [
        "Amount raised",
        "$24M"
      ]
    ],
    "summary": "Rail is a fast-growing e-commerce brand handling thousands of weekly support tickets. Manual ticket volume was outpacing their team's capacity. We deployed an AI support agent that now resolves 94% of inbound tickets autonomously.",
    "quote": {
      "quote": "Our team was answering the same five questions all day. Now they spend their time on the conversations that actually need a person.",
      "name": "Daniel Cho",
      "role": "Head of Customer Support",
      "image": "rail-author"
    },
    "sections": [
      {
        "title": "Overview",
        "paragraphs": [
          "Rail is an e-commerce company selling direct-to-consumer across three markets. As order volume grew, so did their support inbox, and their small team couldn’t keep pace with the flood of shipping questions, return requests, and order status checks flowing in every day."
        ]
      },
      {
        "title": "The problem",
        "paragraphs": [
          "Rail’s support team was handling over 3,000 tickets a week, the majority of which were repetitive questions with predictable answers. Average first response time had crept up to 6 hours, and customers were increasingly turning to social media to complain about slow replies. The team was hiring, but new agents took weeks to ramp up and turnover was high. Rail needed a way to handle repetitive volume without burning out the humans who handled the tickets that actually required judgment."
        ]
      },
      {
        "title": "What we built",
        "paragraphs": [
          "We began with an AI audit of Rail’s support inbox, categorising ticket types by volume and complexity. The audit found that four ticket categories, order status, shipping delays, return requests, and sizing questions, accounted for the vast majority of total volume. We designed and deployed a custom AI support agent trained on Rail’s product catalog, shipping policies, and return workflows, integrated directly into their existing helpdesk. The agent resolves tickets autonomously end to end, and escalates only the cases that need a human’s judgment, such as damaged goods disputes or account-level issues."
        ]
      },
      {
        "title": "The results",
        "paragraphs": [
          "Within eight weeks, the AI agent was resolving 94% of all inbound tickets without human involvement. Average first response time dropped from 6 hours to under 2 minutes. Rail’s support team went from firefighting repetitive tickets to focusing entirely on complex, high-value customer interactions."
        ],
        "chart": true
      },
      {
        "title": "Why it worked",
        "paragraphs": [
          "The AI audit made the difference. Instead of automating support broadly and hoping it worked, we targeted the four highest-volume ticket categories first, proved the agent could handle them reliably, then expanded its scope. The agent didn’t just take work off the team’s plate, it changed what the team’s job actually was."
        ]
      },
      {
        "title": "What’s next",
        "paragraphs": [
          "Rail is now working with us to extend the agent into proactive outreach, flagging shipping delays before customers even ask. The infrastructure is already there. The next phase is about getting ahead of the ticket instead of just resolving it faster."
        ]
      }
    ],
    "chart": {
      "title": "Ticket automation",
      "ticks": [
        "0%",
        "25%",
        "50%",
        "75%",
        "100%"
      ],
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "11",
        "12",
        "13"
      ],
      "values": [
        20.0,
        20.0,
        35.0,
        45.0,
        45.0,
        50.0,
        55.0,
        65.0,
        80.0,
        80.0,
        90.0,
        92.0,
        94.0
      ]
    }
  },
  {
    "slug": "leap",
    "company": "Leap",
    "title": "Leap saw a 3.2x increase in qualified leads.",
    "about": "Leap is a direct-to-consumer sportswear brand selling performance gear through its own webshop.",
    "facts": [
      [
        "Industry",
        "E-commerce"
      ],
      [
        "Company size",
        "20-50 employees"
      ],
      [
        "Founded",
        "2021"
      ],
      [
        "Amount raised",
        "$8.5M"
      ]
    ],
    "summary": "Leap is a direct-to-consumer e-commerce brand generating steady traffic but converting almost none of it into sales conversations. We deployed an AI SDR agent that now qualifies and routes leads automatically, tripling their qualified pipeline.",
    "quote": {
      "quote": "We were paying to generate leads and then losing them to our own response time. It was the most expensive kind of inefficiency.",
      "name": "Priya Shah",
      "role": "Head of Growth",
      "image": "priya"
    },
    "sections": [
      {
        "title": "The situation",
        "paragraphs": [
          "Leap had no shortage of interest. Their ad spend was driving thousands of monthly visitors, but almost none of that traffic converted into an actual sales conversation. Inbound leads sat untouched in a spreadsheet for days before anyone followed up, by which point most had gone cold or bought from a competitor instead. Leap’s two-person sales team simply couldn’t keep pace with volume, and hiring more reps wasn’t in the budget."
        ]
      },
      {
        "title": "Our approach",
        "paragraphs": [
          "We ran an AI audit across Leap’s entire funnel, from ad click to first sales touch, and found the biggest leak sitting right at lead qualification. Most inbound leads needed only a handful of qualifying questions before they were ready for a human conversation, but nobody was asking them fast enough. We built a custom AI SDR agent trained on Leap’s ideal customer profile, product catalog, and objection handling, and connected it directly to their CRM and calendar."
        ]
      },
      {
        "title": "The build",
        "paragraphs": [
          "The agent engages every new lead within seconds of signup, asks qualifying questions over chat, and books a call directly onto a rep’s calendar for anyone who qualifies. Leads that don’t qualify are nurtured automatically instead of abandoned. The sales team now only speaks to leads who are already warm and ready to buy."
        ]
      },
      {
        "title": "The impact",
        "paragraphs": [
          "Within eight weeks, qualified leads grew 3.2x, and average response time dropped from 41 hours to under 60 seconds. Leap’s two reps now spend their entire day in sales conversations instead of chasing cold spreadsheets."
        ],
        "chart": true
      },
      {
        "title": "Looking ahead",
        "paragraphs": [
          "Leap is now scoping a second agent to handle post-purchase upsell conversations, using the same qualification logic to identify which customers are ready for a second sale."
        ]
      }
    ],
    "chart": {
      "title": "Qualified leads per week",
      "ticks": [
        "0",
        "30",
        "60",
        "90",
        "120"
      ],
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "values": [
        21.0,
        21.0,
        38.0,
        38.0,
        58.0,
        58.0,
        68.0,
        68.0
      ]
    }
  },
  {
    "slug": "coreos",
    "company": "CoreOS",
    "title": "How CoreOS books 375 calls weekly with AI.",
    "about": "CoreOS builds patient administration software used by more than 200 clinics and GP practices.",
    "facts": [
      [
        "Industry",
        "Healthcare software"
      ],
      [
        "Company size",
        "100-200 employees"
      ],
      [
        "Founded",
        "2017"
      ],
      [
        "Amount raised",
        "$46M"
      ]
    ],
    "summary": "CoreOS is a healthcare software company serving 200+ clinics. Manual appointment booking was overwhelming their support team and frustrating patients. We deployed an AI voice agent that now handles 90% of all inbound booking calls autonomously.",
    "quote": {
      "quote": "Patients were waiting on hold for something software could handle in seconds. Now our team only takes the calls that really need them.",
      "name": "Hannah Becker",
      "role": "Head of Operations",
      "image": "coreos-author"
    },
    "sections": [
      {
        "title": "Overview",
        "paragraphs": [
          "CoreOS is a healthcare software company that helps clinics and GP practices manage patient administration. Despite serving over 200 healthcare providers, their appointment booking process was entirely manual, tying up their support team with repetitive calls while patients waited on hold."
        ]
      },
      {
        "title": "The problem",
        "paragraphs": [
          "During peak hours, patients were waiting up to 18 minutes to book an appointment. Support staff spent the majority of their day on the phone checking availability, logging bookings, and sending confirmations by hand. Missed calls meant missed appointments, and missed appointments meant lost revenue for CoreOS’s clients. Hiring more staff wasn’t the answer, since the volume was too unpredictable and the economics didn’t hold up. CoreOS needed a solution that could absorb demand spikes without growing headcount."
        ]
      },
      {
        "title": "What we built",
        "paragraphs": [
          "We started with an AI audit across three of CoreOS’s client environments to map the booking workflow end to end. The audit identified appointment intake as the single highest-impact automation opportunity, accounting for over 70% of all inbound support volume. We designed and deployed a custom AI voice agent integrated directly into CoreOS’s existing scheduling infrastructure. The agent handles inbound calls autonomously, greeting patients, checking real-time availability, booking appointments, and sending confirmations, escalating only when a human is genuinely needed."
        ]
      },
      {
        "title": "The results",
        "paragraphs": [
          "Weekly bookings grew from 140 to 375 within six weeks of launch, a 208% increase driven entirely by capacity the team previously didn’t have. Missed calls dropped from 47 per week to near zero. Staff hours spent on booking fell by 81%, freeing the support team to handle complex queries that actually required human judgment."
        ],
        "chart": true
      },
      {
        "title": "Why it worked",
        "paragraphs": [
          "The outcome came down to building in the right place. The AI audit upfront ensured we didn’t automate assumptions, we automated the actual bottleneck. The voice agent didn’t replace CoreOS’s team. It absorbed the work their team was never meant to be doing in the first place. CoreOS has since rolled the solution out across eleven client practices, with two more onboarding this quarter."
        ]
      },
      {
        "title": "What’s next",
        "paragraphs": [
          "CoreOS is now exploring a second engagement to automate patient follow-up and prescription renewal reminders, two workflows the audit flagged as high-potential but deprioritised in the first build phase. The foundation is already in place, and the next agent is already scoped."
        ]
      }
    ],
    "chart": {
      "title": "Weekly bookings",
      "ticks": [
        "0",
        "100",
        "200",
        "300",
        "400"
      ],
      "labels": [
        "-6 wk",
        "Launch",
        "+6 wk"
      ],
      "values": [
        125.0,
        150.0,
        110.0,
        160.0,
        140.0,
        115.0,
        150.0,
        180.0,
        230.0,
        290.0,
        315.0,
        375.0
      ]
    }
  },
  {
    "slug": "kestrel",
    "company": "Kestrel",
    "title": "Kestrel now quotes freight in 90 seconds.",
    "about": "Kestrel is a freight forwarder moving road and sea cargo for manufacturers across Europe and Asia.",
    "facts": [
      [
        "Industry",
        "Logistics"
      ],
      [
        "Company size",
        "200-500 employees"
      ],
      [
        "Founded",
        "2011"
      ],
      [
        "Amount raised",
        "$58M"
      ]
    ],
    "summary": "Kestrel is a freight forwarder handling more than 400 quote requests every week. Building each quote by hand took hours, and slow answers were costing them shipments. We deployed an AI quoting agent that now sends accurate freight quotes in about 90 seconds.",
    "quote": {
      "quote": "We didn't lose shipments because our prices were wrong. In fact, we lost them because a competitor answered first.",
      "name": "Mila Novak",
      "role": "Head of Sales",
      "image": "kestrel-author"
    },
    "sections": [
      {
        "title": "Where it started",
        "paragraphs": [
          "In freight, the first accurate quote usually wins the shipment. Kestrel received more than 400 quote requests a week, each arriving as an email with its own format, attachments and missing details. A sales coordinator had to pull out the cargo details, check carrier rates across several systems, add surcharges and write the quote by hand. The average quote took close to six hours to send, and by then many customers had already booked with a faster competitor."
        ]
      },
      {
        "title": "Where we looked",
        "paragraphs": [
          "An AI audit of Kestrel’s quoting process showed that most of those six hours went to searching and retyping, not deciding. Coordinators entered the same cargo details into multiple tools and looked up rates that changed every week. Only a small share of requests actually needed a person’s judgment, such as oversized cargo or new routes."
        ]
      },
      {
        "title": "What we built",
        "paragraphs": [
          "We built an AI quoting agent that reads every incoming request, extracts the cargo details and asks the customer for anything that’s missing. It pulls live carrier rates, applies Kestrel’s margins and surcharges, and sends a complete, branded quote. Requests that fall outside the standard rules go to a coordinator with every detail already filled in."
        ]
      },
      {
        "title": "What changed",
        "paragraphs": [
          "The average quote time dropped from almost six hours to around 90 seconds. Kestrel now answers every standard request before most competitors have opened the email, and the share of quotes that turn into bookings rose from 18% to 31%. Coordinators spend their time on complex shipments and customer relationships instead of rate lookups."
        ],
        "chart": true
      },
      {
        "title": "What’s next for Kestrel",
        "paragraphs": [
          "Kestrel is now applying the same agent to shipment updates, so customers get proactive status messages instead of having to ask."
        ]
      }
    ],
    "chart": {
      "title": "Average quote time (minutes)",
      "ticks": [
        "0",
        "100",
        "200",
        "300",
        "400"
      ],
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "values": [
        350.0,
        340.0,
        310.0,
        220.0,
        120.0,
        45.0,
        12.0,
        4.0,
        2.0,
        1.5
      ]
    }
  },
  {
    "slug": "horizon",
    "company": "Horizon",
    "title": "Horizon saves 34 hours a week with AI agents.",
    "about": "Horizon is a real estate agency managing sales and rentals for more than 900 residential properties.",
    "facts": [
      [
        "Industry",
        "Real estate"
      ],
      [
        "Company size",
        "50-200 employees"
      ],
      [
        "Founded",
        "2016"
      ],
      [
        "Amount raised",
        "$31M"
      ]
    ],
    "summary": "Horizon is a real estate agency managing more than 900 residential listings. Their agents were losing entire workdays to listing admin, viewing schedules and document checks. We deployed a set of agentic workflows that now saves the team 34 hours every week.",
    "quote": {
      "quote": "Our agents were spending their best hours behind a screen instead of with clients. The work had to get done, it just shouldn't have been theirs.",
      "name": "Lucas Brandt",
      "role": "Operations Director",
      "image": "horizon-author"
    },
    "sections": [
      {
        "title": "Where it started",
        "paragraphs": [
          "Horizon’s agents were hired to sell and rent homes, but a growing share of their week went to everything around it. Every new listing meant writing a description, resizing photos and publishing to four property portals by hand. Viewing requests came in through email, phone and portal messages, and each one had to be matched against agent calendars and confirmed manually. Once a buyer or tenant committed, someone had to chase payslips, ID documents and references before the file could move forward. Across the team, this added up to more than 50 hours of admin every week."
        ]
      },
      {
        "title": "Where we looked",
        "paragraphs": [
          "We started with an AI audit of Horizon’s week, mapping every recurring task across sales, rentals and the back office. Three workflows stood out: creating listings, coordinating viewings and collecting documents. Together they made up most of the admin load, and all three followed predictable steps that rarely needed an agent’s judgment."
        ]
      },
      {
        "title": "What we built",
        "paragraphs": [
          "We built three connected agentic workflows. The first turns an agent’s notes and photos into a complete listing and publishes it to every portal within minutes. The second handles viewing requests end to end, proposing times from live agent calendars, confirming with the client and sending reminders. The third collects and checks documents from buyers and tenants, and only flags incomplete or unusual files for a person to review."
        ]
      },
      {
        "title": "What changed",
        "paragraphs": [
          "Within ten weeks, the workflows were saving Horizon’s team 34 hours every week. New listings now go live the same day instead of after two or three, viewing confirmations go out within minutes, and files reach agents complete and ready for a decision. The time saved went straight back into viewings and client meetings."
        ],
        "chart": true
      },
      {
        "title": "What’s next for Horizon",
        "paragraphs": [
          "Horizon is now extending the same approach to tenant communication after move-in, starting with maintenance requests and contract renewals."
        ]
      }
    ],
    "chart": {
      "title": "Hours saved per week",
      "ticks": [
        "0",
        "10",
        "20",
        "30",
        "40"
      ],
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "values": [
        0.0,
        4.0,
        9.0,
        13.0,
        18.0,
        22.0,
        26.0,
        29.0,
        32.0,
        34.0
      ]
    }
  }
];
