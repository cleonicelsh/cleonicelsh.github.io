/* ==========================================================================
   CLEONICE LIM — PORTFOLIO CONTENT
   --------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE TEXT ON THE SITE.
   - Change anything between the quotation marks "like this".
   - Keep the commas and brackets [ ] { } exactly where they are.
   - To add an item (a project, a job, a skill), copy a whole { ... }, block
     and paste it right after another one.
   - To remove an item, delete its whole { ... }, block.
   - Images live in the /assets folder. Swap a file there (keep the name) or
     change the file name in the "img" lines below.
   - Small bits of HTML are allowed in text, e.g. <b>bold</b> or <em>italic</em>.
   ========================================================================== */

const CONTENT = {

  /* ---------- 1. BASICS ---------- */
  meta: {
    title: "Cleonice Lim — Growth, Lifecycle & AI Marketing",
    description: "Marketing & Psychology undergraduate who builds AI systems for CRM, lifecycle and growth teams. Disney+, Publicis Groupe, GoWabi, Mowin Digital."
  },

  person: {
    name: "Cleonice Lim",
    eyebrow: "Cleonice Lim · Growth & Lifecycle Marketer",
    status: "Available from March 2027",
    headline: "Marketing that thinks, <em>built with AI.</em>",
    lead: "I design AI systems that make CRM and lifecycle teams faster, cheaper and sharper — then teach the team to run them.",
    sub: "CRM · Lifecycle · Experimentation · Marketing automation",
    bio: "Marketing & Psychology undergraduate (SMU, Marketing Analytics track) with 2+ years of internships across CRM and growth marketing at Disney+, media planning and data intelligence at Publicis Groupe, and campaign marketing at GoWabi and Mowin Digital. I like the part of marketing where creative judgement meets systems thinking.",
    email: "cleonicelsh@gmail.com",
    linkedin: "https://www.linkedin.com/in/cleonicelim",
    location: "Singapore"
    // phone is intentionally left off the public site. Add  phone: "+65 ...",  here if you want it shown.
  },

  /* ---------- 1b. HERO FLOATING CARDS (right side of the first screen) ---------- */
  hero: {
    cards: [
      { label: "AI Copywriting Hub", big: "100%", text: "of agency spend on copy production eliminated" },
      { label: "Jira × Airtable automation", big: "2h → 5m", text: "a monthly task, automated" },
      { label: "One hub, four channels", chips: ["Push", "Email", "In-App", "CTV"], text: "Disney+ lifecycle · 7 markets" }
    ]
  },

  /* ---------- 2. SCROLLING TICKER (top of page) ---------- */
  marquee: [
    "AI Copywriting Hub", "Jira × Airtable Automation", "Claravine ID Pipeline",
    "A/B Testing", "CRM & Lifecycle", "Disney+ SEA", "Push · Email · In-App · CTV",
    "Marketing Analytics", "Prompt & Workflow Design"
  ],

  /* ---------- 3. HEADLINE NUMBERS ----------
     Each stat is built from "parts": a number (num) that counts up, or fixed text (txt).
     dec = number of decimal places.                                                  */
  stats: [
    { parts: [{ num: 100 }, { txt: "%" }],
      label: "of agency spend on copy production eliminated",
      note: "AI copywriting hub" },
    { parts: [{ num: 2 }, { txt: "h" }, { txt: " → " }, { num: 5 }, { txt: "m" }],
      label: "to create a month of Jira tickets",
      note: "Jira × Airtable automation" },
    { parts: [{ num: 1.7, dec: 1 }, { txt: "–" }, { num: 4.2, dec: 1 }, { txt: "%" }],
      label: "lift in streams from simple push, at up to 99% confidence",
      note: "Rich vs. simple push A/B test" },
    { parts: [{ num: 7 }],
      label: "markets across SEA & Greater China",
      note: "SG · MY · TH · PH · ID · TW · HK" }
  ],

  /* ---------- 4. AI PROJECTS (the headline section) ---------- */
  ai: {
    label: "01 — AI WORK",
    title: "AI, <span>shipped.</span>",
    intro: "Not sandbox experiments. These are tools I designed, built and onboarded teammates onto at Disney+ — used on real campaigns across Southeast Asia.",

    projects: [
      {
        num: "01",
        visual: "copy",                       // which interactive visual to show (don't change)
        title: "AI Copywriting Hub",
        kicker: "Claude · Prompt systems · Knowledge design",
        summary: "A Claude-powered hub that drafts on-brand Push, Email, In-App and CTV copy by learning how the team already writes — so agencies are no longer needed for copy production.",
        result: "100% of agency spend on copy production eliminated",
        bullets: [
          "Audited and centralised <b>2024–2026 approved campaign copy</b> across four channels, then had Claude mine it for what repeats: lengths, tone by campaign type, CTAs, naming habits.",
          "Turned those patterns into a reference library — Brand Voice Guide, Format Spec Sheet, Campaign Playbook, Glossary and Title Synopsis Library — plus a one-line-per-piece Request Sheet.",
          "Built a <b>definition hub</b> that teaches the model internal lingo, campaign objectives and business abbreviations.",
          "Humans stay in the loop: Claude drafts, people approve. <b>Confidence markers</b> flag any fact that isn't verified.",
          "Packaged as a shared team workspace so other regional teams adopt it without re-explaining the brand — now extended to Thailand, Indonesia and the Philippines with market-specific voice and format addenda."
        ],
        tags: ["Claude", "Brand voice", "Knowledge base", "Workflow design", "Multi-market"],
        steps: [
          { t: "Gather", d: "Pulled approved past campaigns across Push, Email, In-App, CTV." },
          { t: "Find patterns", d: "Claude studied lengths, tone, CTAs and naming." },
          { t: "Write the guides", d: "Patterns became plain-language reference docs." },
          { t: "Test & refine", d: "Real requests exposed gaps; fixes fed back in." }
        ]
      },
      {
        num: "02",
        visual: "terminal",
        title: "Jira × Airtable Automation",
        kicker: "Python · APIs · Claude as co-developer",
        summary: "A Python tool that turns the team's two-months-ahead campaign calendar in Airtable into Jira tickets — in one run instead of an afternoon.",
        result: "A 2-hour monthly task cut to 5 minutes",
        bullets: [
          "Creates or updates Jira tickets in <b>batches or per campaign</b>, following the team's ticket template.",
          "Built-in <b>preview mode</b> shows what will change before anything is touched.",
          "Paired with a dedicated Claude Project that already understands the code — teammates fix issues by simply describing the problem.",
          "Wrote the full <b>onboarding guide</b> (setup, usage, token renewal, troubleshooting) so colleagues can run it independently."
        ],
        tags: ["Python", "Jira API", "Airtable API", "Claude Project", "Documentation"]
      },
      {
        num: "03",
        visual: "pipeline",
        title: "Tracking-ID Pipeline",
        kicker: "Agentic workflow · Claude in Chrome · Skills",
        summary: "An agentic workflow that builds campaign tracking IDs, files them in the campaign platform and logs them back — turning a six-step, three-system routine into a single request.",
        result: "Six manual steps across three systems → one request",
        bullets: [
          "Pulls every send flagged as pending from Airtable, builds the Claravine import, reads back the generated codes and enters them where they belong.",
          "Encodes the team's naming rules and ID logic — push, in-app, CTV, email, A/B variants, multi-market and multi-language — as a <b>reusable skill</b>.",
          "Includes verification steps so nothing is silently skipped, plus a user guide so colleagues can run it themselves."
        ],
        tags: ["Agentic AI", "Claude skills", "Browser automation", "Airtable", "Claravine"]
      }
    ],

    more: {
      title: "More in the stack",
      items: [
        { t: "Copy Selection builder", d: "Turns TH / ID / PH copy requests into a ready-to-use selection sheet — fixed-copy translation, V1/V2 drafting and sports flagging included." },
        { t: "Automated title selection", d: "Tested automated title selection as a replacement for manual execution." },
        { t: "Shared AI workspaces", d: "Claude Projects set up with the right context so a new teammate gets full context from their first chat." }
      ]
    }
  },

  /* ---------- 5. EXPERIMENTATION (non-AI proof of analytical thinking) ---------- */
  growth: {
    label: "02 — GROWTH & EXPERIMENTATION",
    title: "Test it. <span>Then trust it.</span>",
    cards: [
      {
        big: "2 of 3",
        head: "Simple push matched or beat rich creative",
        body: "Designed and led an A/B test across major title launches comparing simple vs. rich push formats. Simple push drove a <b>1.7–4.2% lift in streams at up to 99% confidence</b> — informing a more resource-efficient push strategy."
      },
      {
        big: "4 channels",
        head: "Email, push, in-app & CTV — end to end",
        body: "Planned and executed multichannel campaigns from creative brief to performance analysis, managed agency relationships and briefed weekly newsletters across the subscriber lifecycle."
      },
      {
        big: "Tentpoles",
        head: "Big launches, regional reach",
        body: "Drove campaigns around major regional releases — including <i>Avatar: Fire and Ash</i> and Pixar's <i>Hoppers</i> — and coordinated a Hong Kong Disneyland ticket-giveaway perk campaign."
      }
    ]
  },

  /* ---------- 6. TESTIMONIAL ---------- */
  testimonial: {
    label: "03 — IN THEIR WORDS",
    quotes: [
      "Cleonice's standout achievement was leading a massive regional efficiency project: building an automated copy-generation hub.",
      "Her hub streamlined copy workflows, eliminated repetitive agency briefing cycles, and directly saved the business both substantial budget and countless team man-hours.",
      "She operated with a level of maturity, technical adaptability, and strategic insight rarely seen at the intern level."
    ],
    who: "My manager at Disney+",
    role: "Lifecycle & Retention · from a written recommendation"
  },

  /* ---------- 7. EXPERIENCE ---------- */
  experience: {
    label: "04 — EXPERIENCE",
    title: "Where I've <span>worked.</span>",
    jobs: [
      {
        role: "Growth & Retention Intern",
        org: "The Walt Disney Company",
        team: "Disney+ Lifecycle & Retention · TH, PH, ID, MY",
        when: "Aug 2026 – Jan 2027",
        ai: true,
        points: [
          "Independently built an AI copywriting tool that eliminated 100% of agency spend on copy production.",
          "Develop and onboard AI automation tools for manual, day-to-day work (e.g. Jira ticket workflows), cutting a 2-hour task to 5 minutes.",
          "Develop and execute CRM and lifecycle strategies across email, in-app and push to drive acquisition, engagement, retention and win-back in four SEA markets.",
          "Manage agency relationships and write creative briefs for weekly email newsletters; early adopter in a migration to a new marketing platform."
        ]
      },
      {
        role: "Lifecycle & Retention Intern",
        org: "The Walt Disney Company",
        team: "Disney+ Lifecycle & Retention · SG, TW, HK",
        when: "May 2026 – Aug 2026",
        points: [
          "Designed and led an A/B test of simple vs. rich push: simple matched or outperformed rich in 2 of 3 tests, with a 1.7–4.2% lift in streams at up to 99% confidence.",
          "Planned and executed multichannel (email, push, in-app) campaigns with regional lifecycle leads, from brief to performance analysis.",
          "Built and maintained the regional marketing calendar; briefed creative agencies on copy direction."
        ]
      },
      {
        role: "Account Management & Data Intelligence Intern",
        org: "Publicis Groupe Singapore",
        team: "Regional Kenvue account — Aveeno, Band-Aid, Zyrtec, Johnson's, Listerine",
        when: "May 2025 – Dec 2025",
        points: [
          "Supported regional media planning using GWI, Nielsen and proprietary tools; independently led competitor analysis.",
          "Built and maintained a competitive spend database across regional markets for client reporting.",
          "Contributed to a client-facing dashboard by cleaning, normalising and filtering client and competitor advertising data."
        ]
      },
      {
        role: "Onsite & Campaign Marketing Intern",
        org: "GoWabi",
        team: "Bangkok · SMU Global Innovation Immersion Program",
        when: "May 2024 – Jul 2024",
        points: [
          "Maintained website and app content; managed third-party listings for partners CreaTrip and MyRealTrip.",
          "Planned and ran campaigns across Instagram, TikTok and the GoWabi platform, from research and ideation to content creation."
        ]
      },
      {
        role: "Marketing Intern",
        org: "Mowin Digital Holdings",
        team: "B2B MarTech",
        when: "Dec 2023 – Apr 2024",
        points: [
          "Led influencer sourcing and outreach across TikTok, YouTube, Instagram and X for TiDB (powered by PingCAP).",
          "Drove lead generation and tracked performance for SS&C Blue Prism Live Singapore — an event attended by 258 senior financial- and healthcare-sector executives."
        ]
      }
    ],
    education: [
      { t: "Singapore Management University", d: "B.Soc.Sci. Psychology · 2nd Major Marketing · Track in Marketing Analytics · 2022 – 2026" },
      { t: "Raffles Institution (Junior College)", d: "Integrated Programme · 2020 – 2021" }
    ]
  },

  /* ---------- 8. EARLIER WORK GALLERY (images from your portfolio PDF) ---------- */
  work: {
    label: "05 — CAMPAIGN WORK",
    title: "Earlier work, <span>up close.</span>",
    groups: [
      {
        name: "Disney+",
        tag: "Lifecycle & Retention",
        blurb: "Lifecycle messages I worked on that went out to subscribers across email, push and in-app.",
        imgs: [
          { src: "disney-email.jpg", alt: "Disney+ subscriber email modules for X-Men 97 and Lollapalooza", cap: "Disney+ subscriber email" },
          { src: "disney-push.jpg", alt: "Disney+ push notification for Percy Jackson and the Olympians season 3", cap: "Push notification" },
          { src: "disney-inapp-poster.jpg", video: "disney-inapp.mp4", alt: "Disney+ in-app message carousel", cap: "In-app message" }
        ]
      },
      {
        name: "Mowin Digital",
        tag: "B2B MarTech",
        blurb: "LinkedIn and email campaigns for a Workday AI & ML webinar, plus on-the-ground event management for SS&C Blue Prism Live Singapore.",
        imgs: [
          { src: "mowin-email.jpg", alt: "Email invitation to a Workday AI and ML webinar", cap: "Webinar email" },
          { src: "mowin-linkedin.jpg", alt: "LinkedIn post about SS&C Blue Prism Live Singapore", cap: "LinkedIn event post" },
          { src: "mowin-event.jpg", alt: "Main hall at SS&C Blue Prism Live Singapore", cap: "Event hall" },
          { src: "mowin-event-stage.jpg", alt: "Attendees at SS&C Blue Prism Live Singapore", cap: "Event floor · 258 executives" }
        ]
      },
      {
        name: "SMU Sports Fiesta ’23",
        tag: "Deputy of Marketing",
        blurb: "Led marketing for “Kaiho” — identity rollout, an Instagram grid, TikTok highlights, EDMs, merchandise and an on-campus floor installation.",
        imgs: [
          { src: "kaiho-instagram.jpg", alt: "Kaiho 2023 Instagram feed designs", cap: "Instagram grid" },
          { src: "kaiho-tiktok.jpg", alt: "Sports Fiesta TikTok highlights", cap: "TikTok highlights" },
          { src: "kaiho-merch.jpg", alt: "Kaiho branded bottle", cap: "Merchandise · bottle" },
          { src: "kaiho-towel.jpg", alt: "Kaiho embroidered towel", cap: "Merchandise · towel" },
          { src: "kaiho-team.jpg", alt: "The SMU Sports Fiesta 2023 marketing team", cap: "The Sports Fiesta marketing team" },
          { src: "kaiho-floor.jpg", alt: "Sports Fiesta handmade installation", cap: "On-Campus Handmade Wall Installation" }
        ]
      },
      {
        name: "GoWabi",
        tag: "Onsite & campaign marketing",
        blurb: "Daily onsite banner updates, third-party listing support, market research and creator-led content for Thailand's beauty and wellness booking platform.",
        imgs: [
          { src: "gowabi-onsite.jpg", alt: "GoWabi homepage 11.11 campaign banner", cap: "Onsite banners" },
          { src: "gowabi-instagram.jpg", alt: "GoWabi Instagram feed featuring creator content", cap: "Creator content" },
          { src: "gowabi-tiktok.jpg", alt: "GoWabi TikTok creator video", cap: "TikTok KOL video" }
        ]
      }
    ]
  },

  /* ---------- 9. SKILLS ---------- */
  skills: {
    label: "06 — TOOLKIT",
    groups: [
      { name: "AI & Automation", items: ["Claude (Projects, Skills, Chrome)", "Prompt & knowledge design", "Python", "Jira & Airtable APIs", "Workflow automation"] },
      { name: "Marketing", items: ["CRM & Lifecycle", "Email · Push · In-app · CTV", "A/B testing", "Media planning", "Lead generation", "Event management", "Digital advertising"] },
      { name: "Data & Creative", items: ["SQL", "R", "Tableau", "Excel", "Dashboarding", "Canva", "CapCut"] }
    ],
    certs: ["Google Ads (Search & Display)", "HubSpot SEO", "Codecademy Python"],
    languages: "English & Mandarin (fluent) · Korean (basic)"
  },

  /* ---------- 10. CONTACT ---------- */
  contact: {
    label: "07 — CONTACT",
    title: "Let's build<br>something <span>smart.</span>",
    note: "Open to growth, CRM, lifecycle and AI and technology roles from March 2027."
  }
};
