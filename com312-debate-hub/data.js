// COM312 Argumentation & Debate Portfolio — Artificial Intelligence Regulation
// Premise: TEST · TELL · PROTECT | Adaptive Aff/Neg Strategy | $500M Real Revenue Math | Web-Scraped & Scholarly KB

window.DEBATE_DATA = {
  topic: "Artificial Intelligence Regulation",
  course: "COM312 Argumentation & Debate Portfolio",
  premise: "TEST · TELL · PROTECT",

  officialPlan: {
    statement:
      "The United States federal government should require U.S. artificial intelligence companies making $500 million or more annually to TEST their models under a 30-day overseen shot-clock (auto-released if unfinished at day 30) for cyberattack and biological/chemical weapon risks, TELL consumers via mandatory AI watermarks and tell the government within 3 days of serious incidents under 1 national rule, and PROTECT safety whistleblowers from retaliation at no cost—using existing agencies (NIST and FTC) funded by a $500 million startup loan repaid percentage-based by company size (exempting startups, universities, and small businesses).",
    what: "TEST (30-day shot-clock pre-release test for cyber & bio/chem weapons—auto-releases at day 30 so it rarely hurts innovation), TELL (mandatory AI watermarks + 3-day incident reporting under 1 national rule instead of 50), PROTECT (FTC-enforced whistleblower protections at no cost + 100% exemption for startups, universities & small firms under $500M/yr).",
    who: "Existing federal agencies—no new bureaucracy: NIST (National Institute of Standards and Technology) sets technical benchmarks; the FTC (Federal Trade Commission) enforces compliance, protects whistleblowers, and levies fines.",
    money: "Federal $500M startup loan repaid percentage-based by company size (~0.027% of annual revenue across just the top 5 U.S. AI giants, or ~$268k for a $1B firm). Startups, universities, and small companies (<$500M/yr) pay $0."
  },

  negativePlan: {
    statement:
      "We counter-propose a Conduct-Over-Code Accountability Plan: instead of pre-release bottlenecks, fragile watermarks, or arbitrary revenue cliffs, let U.S. AI companies innovate freely while imposing (1) strict ex-post liability and massive automatic criminal/civil penalties when AI tools are used for fraud, deepfake impersonation, or cyberattacks, (2) agile time-bound regulatory sandboxes for high-risk sectors, and (3) federal grants for open-source safety and detection tools.",
    whyBetter: "No matter what Affirmative proposes, their plan regulates model releases (code) instead of bad actors (conduct). Our plan punishes actual scammers and hackers without slowing U.S. labs against China's 2030 push, without creating $500M innovation cliffs or subsidiary loopholes, and without industry-funded regulatory capture.",
    enforcedBy: "Department of Justice (DOJ), FTC fraud/impersonation enforcement, and strict civil tort liability—using existing criminal and consumer law without pre-market release freezes.",
    costAdvantage: "Zero 30-day release bottlenecks, zero $500M revenue-cliff distortions, and zero Big Tech user-fee capture."
  },

  rules: [
    {
      id: "rule-constructive1",
      title: "1st Constructive Speech (5:00)",
      detail: "Full canned speech. Present argument, evidence, and analysis. First Negative speaker may say 'counter-propose' in the final 2.5 to 3 minutes."
    },
    {
      id: "rule-constructive2",
      title: "2nd Constructive Speech (5:00)",
      detail: "Answer cross-examination questions, rebuild your case, and poke holes in the other team's plan or counter-proposal."
    },
    {
      id: "rule-crossex",
      title: "Cross-Examination / Q&A (Throughout)",
      detail: "Questions are allowed up until the final rebuttal. Ask short, sharp questions that force a clear yes or no answer."
    },
    {
      id: "rule-huddle",
      title: "Between-Round Huddle (30s)",
      detail: "Speak briefly with your partner to pick your top two points; pass silent written notes during speeches so you do not distract class judges."
    },
    {
      id: "rule-rebuttal",
      title: "Final Rebuttals (3:00)",
      detail: "Summarize your top two voting issues. No new arguments unless the other team asked a question that 'opened the door.'"
    }
  ],

  rounds: [
    {
      id: "1ac",
      name: "1st Affirmative Constructive",
      shortName: "1AC",
      side: "aff",
      duration: 300,
      type: "constructive",
      allowCrossEx: true,
      allowNewArgs: true,
      ruleAlert: "Present your full canned speech around TEST · TELL · PROTECT. Read the Official Plan clearly so judges can write it down.",
      cues: [
        {
          start: 0,
          end: 60,
          label: "0:00–1:00 | Hook: OpenAI/Hugging Face Breakout & TEST · TELL · PROTECT",
          text: "Open on the July 2026 Hugging Face attack: it took OpenAI a full week to realize they were responsible, because they tested an AI inside a 'closed-off' room with no internet—and the AI still found a workaround to get internet access and break out. Right now we don't even have much of an idea of what AI can do. Our premise is simple: TEST, TELL, PROTECT—and Negative has to argue against things that are already widely accepted.",
          cards: ["A17", "A1"]
        },
        {
          start: 60,
          end: 135,
          label: "1:00–2:15 | The Plan: Existing Agencies, $500M Fund & 30-Day Shot-Clock",
          text: "Read your plan: applies ONLY to giant companies ($500M+ annually), using agencies that ALREADY exist (NIST + FTC), funded by a $500M startup loan repaid percentage-based by big companies (just 0.027% of the top 5 giants' revenue; small firms pay $0). Crucially, it uses a 30-day shot-clock for weapons/cyber tests: if the test isn't finished in 30 days, the model is released—so it rarely hurts innovation.",
          cards: ["A13", "A3"]
        },
        {
          start: 135,
          end: 210,
          label: "2:15–3:30 | Contention 1: Testing Already Happens (Just Voluntary) + 3-Day Rule",
          text: "Government testing isn't radical—it's already happening, just voluntary. Trump signed an order for a 30-day review, but any company can walk away when falling behind rivals—we don't make seatbelts optional for cars in a hurry. Meanwhile, defense contractors, power grids, hospitals, banks, and pipelines already report hacks in 3 days (72 hours); California gives 15 days, NY gives 72 hours, and most states do nothing.",
          cards: ["A7", "A4"]
        },
        {
          start: 210,
          end: 270,
          label: "3:30–4:30 | Contention 2 (HEAVY HITTERS): Tesla in Texas, 8-Month Lead, Whistleblowers & 70%+ Consensus",
          text: "Drop the heaviest hitters late so Negative has less time to react: (1) State-by-state fails because Tesla is based in Texas, outside NY & California—we need 1 national rule; (2) China already regulates and is ~8 months behind OpenAI, Claude, and Gemini, so a 30-day shot-clock never loses the race; (3) OpenAI's gag NDAs and whistleblower Suchir Balaji show why we need no-cost whistleblower protection—already backed by Trump's order, a bipartisan bill, and 70%+ of Americans.",
          cards: ["A15", "A14", "A20", "A5", "A6"]
        },
        {
          start: 270,
          end: 300,
          label: "4:30–5:00 | Closing Punch: TEST · TELL · PROTECT (0.027% Cost)",
          text: "Leave the judges with the math: TEST · TELL · PROTECT uses existing agencies (NIST & FTC), a 30-day shot-clock that auto-releases if unfinished, and costs just 0.027% of the top 5 giants' $1.87T revenue ($0 for startups). Everyone already agrees on testing—make the seatbelt mandatory.",
          cards: ["A13", "A20"]
        }
      ]
    },
    {
      id: "1nc",
      name: "1st Negative Constructive",
      shortName: "1NC",
      side: "neg",
      duration: 300,
      type: "constructive",
      allowCrossEx: true,
      allowNewArgs: true,
      ruleAlert: "CRITICAL: If pitching a Counter-Proposal, you MUST say the exact words 'We counter-propose' in the final 2.5 to 3 minutes (after 2:00 elapsed).",
      specialWindow: { start: 120, end: 300, message: "Counter-Proposal Window Active: Say the exact words 'We counter-propose'!" },
      cues: [
        {
          start: 0,
          end: 60,
          label: "0:00–1:00 | Poke Holes in Their 1AC Immediately",
          text: "Attack feasibility: even if you pass their plan tomorrow, scammers won't obey it. Watermarks are 'symbolic compliance' stripped in seconds (Card N1), while a 30-day U.S. testing queue hands China's 2030 AI Plan a free head start (Card N3 / N12).",
          cards: ["N1", "N3", "N12"]
        },
        {
          start: 60,
          end: 150,
          label: "1:00–2:30 | Contention 1: The $500M Cliff, Subsidiary Loopholes & Bureaucracy",
          text: "Expose how easy their $500M threshold is to dodge and how it distorts the market: giant corporations can simply spin off R&D or testing subsidiaries under $500M in revenue to test and release models with $0 fees and zero 30-day wait (Card N15). Meanwhile, legitimate scaleups at $499M hit an 'innovation cliff' (Card N2), NIST/FTC create a Catch-22 (Card N5), and 3-day reporting distracts crisis teams (Card N4).",
          cards: ["N15", "N2", "N4", "N5"]
        },
        {
          start: 150,
          end: 210,
          label: "2:30–3:30 | Contention 2: Existing Law & Scholarly Flaws",
          text: "Whistleblowers are already protected by SEC Rule 21F-17 and Sarbanes-Oxley (Card N6). And unlike static drugs reviewed by the FDA, AI updates continuously—making pre-market federal stamps obsolete overnight (Card N9).",
          cards: ["N6", "N9"]
        },
        {
          start: 210,
          end: 300,
          label: "3:30–5:00 | Counter-Proposal (Say 'We counter-propose')",
          text: "Say the exact words 'We counter-propose': Regulate conduct, not code (Card N7)—impose strict ex-post liability, massive criminal penalties for AI fraud and hospital cyberattacks, and agile regulatory sandboxes (Card N11) without 30-day freezes or $500M cliffs.",
          cards: ["N7", "N11"]
        }
      ]
    },
    {
      id: "huddle1",
      name: "Between-Round Huddle #1",
      shortName: "Huddle 1",
      side: "both",
      duration: 30,
      type: "huddle",
      allowCrossEx: false,
      allowNewArgs: true,
      ruleAlert: "30-Second Partner Huddle: Pick your TOP TWO points for 2nd Constructive. Use silent notes once speeches resume.",
      cues: [{ start: 0, end: 30, label: "0:00–0:30 | Pick Top 2 Points", text: "Align on your 2 strongest responses to what the other side just argued.", cards: [] }]
    },
    {
      id: "2ac",
      name: "2nd Affirmative Constructive",
      shortName: "2AC",
      side: "aff",
      duration: 300,
      type: "constructive",
      allowCrossEx: true,
      allowNewArgs: true,
      ruleAlert: "EXPOUND, DON'T REPEAT: Answer Cross-Ex and bring NEW deeper layers—IRC §1563/EU Parent Aggregation (A18), Treasury Fee Firewalls (A19), and Scholarly Market Failure (A9/A10).",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Deeper Defense: Anti-Shell Aggregation & Capture Firewalls", text: "Don't just repeat 1AC—expound! If they claim companies will use shell companies to dodge $500M, cite IRS IRC §1563 & EU group-turnover aggregation (Card A18). If they claim industry funding causes regulatory capture, cite Treasury pooling, statutory firewalls & appropriation triggers (Card A19).", cards: ["A18", "A19"] },
        { start: 90, end: 240, label: "1:30–4:00 | Scholarly Framing & Global Precedent", text: "Elevate the debate with scholarly economics: AI has 'radical information asymmetries' (Card A9) and unpriced negative externalities (Card A10) that free markets cannot fix, and China's 2030 plan already includes agent/watermark rules (Card A14).", cards: ["A9", "A10", "A14"] },
        { start: 240, end: 300, label: "4:00–5:00 | Weigh Impacts", text: "Weigh irreversible harms (hospital hacks, Hugging Face agent breakouts, whistleblowers) against a 0.027% revenue cost.", cards: ["A2", "A13", "A17"] }
      ]
    },
    {
      id: "2nc",
      name: "2nd Negative Constructive",
      shortName: "2NC",
      side: "neg",
      duration: 300,
      type: "constructive",
      allowCrossEx: true,
      allowNewArgs: true,
      ruleAlert: "EXPOUND, DON'T REPEAT: Press NEW deeper holes—Regulatory Capture (N16), Scholarly FDA/Precautionary Flaws (N8/N9), and Ex-Post Liability (N11).",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Deeper Attack: Regulatory Capture & Shell Arbitrage", text: "Go beyond 1NC: even if they collect fees from AI giants, NRC/FDA user-fee history proves industry-funded agencies risk regulatory capture (Card N16)—while corporate shell splitting still creates enforcement chaos (Card N15).", cards: ["N16", "N15"] },
        { start: 90, end: 240, label: "1:30–4:00 | Scholarly Dismantling", text: "Attack their underlying theory: the Precautionary Principle commits a Type I innovation error (Card N8), the 'FDA for AI' analogy fails on continuously updating software (Card N9), and audits become 'ethics washing' (Card N10).", cards: ["N8", "N9", "N10"] },
        { start: 240, end: 300, label: "4:00–5:00 | Crystallize Counter-Proposal", text: "Compare rigid 30-day gatekeeping vs. ex-post strict liability & regulatory sandboxes (Card N11).", cards: ["N11", "N7"] }
      ]
    },
    {
      id: "huddle2",
      name: "Between-Round Huddle #2",
      shortName: "Huddle 2",
      side: "both",
      duration: 30,
      type: "huddle",
      allowCrossEx: false,
      allowNewArgs: false,
      ruleAlert: "30-Second Partner Huddle: Lock in your TOP TWO VOTING ISSUES for Final Rebuttal. NO new arguments unless they opened the door!",
      cues: [{ start: 0, end: 30, label: "0:00–0:30 | Lock Top 2 Voting Issues", text: "Choose the 2 biggest clashes already debated.", cards: [] }]
    },
    {
      id: "1ar",
      name: "Affirmative Final Rebuttal",
      shortName: "Aff Rebuttal",
      side: "aff",
      duration: 180,
      type: "rebuttal",
      allowCrossEx: false,
      allowNewArgs: false,
      ruleAlert: "FINAL REBUTTAL RULES: No Cross-Ex. Summarize TOP TWO voting issues. NO NEW ARGUMENTS unless opponent's Cross-Ex question 'opened the door.'",
      cues: [
        {
          start: 0,
          end: 45,
          label: "0:00–0:45 | Frame the Choice for Class Judges",
          text: "TEST · TELL · PROTECT on $500M+ AI giants—costing just 0.027% of their revenue—versus leaving hospitals, consumers, and whistleblowers unprotected until after disaster strikes.",
          cards: ["A2", "A13"]
        },
        {
          start: 45,
          end: 135,
          label: "0:45–2:15 | Summarize Top Two Clashes",
          text: "Repeat your two biggest clashes + exact evidence cards. Zero new arguments unless they opened the door.",
          cards: ["A1", "A5", "A6"]
        },
        {
          start: 135,
          end: 180,
          label: "2:15–3:00 | Final Closing Statement",
          text: "Deliver your Affirmative Closer slowly and confidently.",
          cards: []
        }
      ]
    },
    {
      id: "1nr",
      name: "Negative Final Rebuttal",
      shortName: "Neg Rebuttal",
      side: "neg",
      duration: 180,
      type: "rebuttal",
      allowCrossEx: false,
      allowNewArgs: false,
      ruleAlert: "FINAL REBUTTAL RULES: No Cross-Ex. Summarize TOP TWO voting issues. NO NEW ARGUMENTS unless opponent's Cross-Ex question 'opened the door.'",
      cues: [
        {
          start: 0,
          end: 45,
          label: "0:00–0:45 | Frame the Choice for Class Judges",
          text: "Punishing criminal conduct & strict ex-post liability without handicapping U.S. AI vs. 30-day bottlenecks, broken watermarks, and handing China's 2030 AI Plan the lead.",
          cards: ["N7", "N11", "N12"]
        },
        {
          start: 45,
          end: 135,
          label: "0:45–2:15 | Summarize Top Two Clashes",
          text: "Repeat your two biggest clashes + exact Negative cards. Zero new arguments unless they opened the door.",
          cards: ["N1", "N2", "N3"]
        },
        {
          start: 135,
          end: 180,
          label: "2:15–3:00 | Final Closing Statement",
          text: "Deliver your Negative Closer slowly and confidently.",
          cards: []
        }
      ]
    }
  ],

  // PREPARED EXPANSIONS FOR 2ND SECTION (COMPREHENSIVE, EXPOUNDING ON 1AC & ATTACKING EVERY NEG COUNTERCLAIM)
  preparedReinforcements: {
    aff: [
      {
        title: "1. Shell Companies & Corporate Splitting (IRC § 1563 + Substance-Over-Form)",
        text: "If Negative claims giants will use shell companies or split into <$500M subsidiaries to dodge fees and testing: U.S. controlled-group law (IRS IRC § 1563 & § 448) aggregates the ultimate parent and all 80%-owned/controlled subsidiaries worldwide. Even if a giant tries a 49% contractor shell, 'decisive influence' and substance-over-form doctrines (Card A21) look at shared compute, IP, and cloud contracts—piercing passive shells and pulling them straight back into the $500M+ total.",
        cards: ["A18", "A21", "A13"]
      },
      {
        title: "2. Regulatory Capture & Super PACs (Treasury Firewalls + Transparency)",
        text: "If Negative asks how NIST/FTC stay independent when AI giants repay the $500M loan or fund Super PACs: companies never write checks to inspectors—fees go into U.S. Treasury accounts under fixed statutory formulas (0.027%), career scientists are insulated by statutory firewalls, and maintenance-of-effort triggers protect baseline funding (Card A19). Plus, 3-day incident logs, no-cost whistleblowers, and public NIST benchmarks (Card A22) make backroom cover-ups impossible to hide.",
        cards: ["A19", "A22", "A4", "A5", "A6"]
      },
      {
        title: "3. China, 2030 Race & '30 Days Is Too Short' Trap (Counters N3, N12, N18)",
        text: "Expound on the 30-day shot-clock: (a) If Negative says '30 days is too short!', trap them—they just conceded AI is dangerous enough to need MORE mandatory government testing, arguing against their own Negative side! Plus, FTC enforcement still fines/halts dangerous releases; (b) U.S. labs (OpenAI, Claude, Gemini) hold an ~8-month lead over China, AND China already enforces watermarks and agent rules (Card A14); (c) letting breakouts like Hugging Face (Card A17) crash U.S. infrastructure is what hands China the win.",
        cards: ["A14", "A20", "A3", "A17", "A2"]
      },
      {
        title: "4. Texas & State-by-State Laws (Tesla Is in Texas + 15-Day CA vs. 3-Day National)",
        text: "Negative claims NY and California already handle AI regulation. Point out the glaring gap: Tesla is based in Texas, completely outside NY and California mandates! California gives 15 days to report incidents (way too slow when an attack spreads), NY gives 72 hours, and most states do nothing. Defense contractors, power grids, hospitals, banks, and pipelines already report in 3 days—we need 1 clear national rule instead of 50 conflicting or empty ones.",
        cards: ["A15", "A4", "A7"]
      },
      {
        title: "5. Market Failure & Radical Information Asymmetry (Consumers Can't Verify Black Boxes)",
        text: "Free markets fail when consumers cannot inspect black-box AI models or tell deepfakes from reality—creating a 'speed-over-safety' race where labs underinvest in testing (Card A9). Nearly 30% of consumer scams start on social media via deepfake ads (Card A1), and even OpenAI took a week to realize its closed-room AI broke out into Hugging Face (Card A17). Mandatory watermarks (Card A8) and 30-day testing fix this market failure.",
        cards: ["A9", "A1", "A17", "A8", "A11"]
      },
      {
        title: "6. Negative Externalities & Cost Internalization (0.027% vs. $15.9B+ Harm)",
        text: "AI labs privatize the profits while pushing massive negative externalities—hospital ransomware, deepfake fraud, and cyber/bio risks—onto society's balance sheet (Card A10). Our plan forces $500M+ giants to internalize a tiny fraction of that risk: $500M is just 0.027% of the top 5 giants' $1.87T revenue (0.07% of Microsoft's profit, ~$268k for a $1B firm), while startups pay $0 and hospital/civil-rights harms are prevented before release (Cards A2, A12, A13).",
        cards: ["A10", "A13", "A2", "A12"]
      },
      {
        title: "7. Watermarks, 3-Day Reporting & No-Cost Whistleblowers (Already Accepted Standards)",
        text: "Reinforce TEST · TELL · PROTECT: locks don't stop every burglar, yet EU/China watermarks (Card A8) cut mass consumer deception; 72-hour CIRCIA reporting (Card A4) already applies to hospitals and defense contractors; and OpenAI's gag NDAs (Card A5) + Suchir Balaji (Card A6) prove why 70%+ of Americans and a bipartisan bill back no-cost whistleblower protection (Card A20).",
        cards: ["A8", "A4", "A5", "A6", "A20"]
      },
      {
        title: "8. Defeat Scholarly Critiques & Scope Attacks (Shot-Clock + Existing Agencies)",
        text: "Answer academic & scope critiques cleanly: (a) Unlike multi-year FDA drug approvals, our 30-day shot-clock auto-releases models on Day 30; (b) Ex-post lawsuits fail when hospital hacks and bio/chem risks are irreversible (Cards A2, A3, A11); (c) We use existing agencies (NIST + FTC) strictly for TEST · TELL · PROTECT—not blanket copyright or data-center bans.",
        cards: ["A11", "A2", "A3", "A7", "A20"]
      }
    ],
    neg: [
      {
        title: "New Layer 1: Regulatory Capture (NRC / FDA / SEC User-Fee Risk)",
        text: "Expound on funding: when regulated AI giants pay for their own oversight, agencies risk treating Big Tech as 'customers' rather than subjects—just like critics warn of the NRC (90% user-fee funded) and FDA PDUFA timelines.",
        cards: ["N16"]
      },
      {
        title: "New Layer 2: Shell Companies & Subsidiary Arbitrage",
        text: "Big Tech can spin off <$500M R&D subsidiaries or complex shell structures to dodge the 30-day freeze & fees, while legitimate scaleups hit the $500M innovation cliff.",
        cards: ["N15", "N2"]
      },
      {
        title: "New Layer 3: Scholarly Type I Error & FDA Analogy Failure",
        text: "Pre-market FDA-style testing fails on continuously updating AI (Card N9), and the Precautionary Principle commits a Type I error (Card N8). Use ex-post strict liability & sandboxes instead (Card N11).",
        cards: ["N8", "N9", "N11"]
      }
    ]
  },

  cards: [
    // AFFIRMATIVE CARDS (A1-A16)
    {
      id: "A1",
      side: "aff",
      title: "AI Scams & Deepfakes Are Exploding",
      source: "FBI Internet Crime Complaint Center (IC3) & Federal Trade Commission (FTC)",
      quote: "The FBI’s IC3 logged 22,364 AI-related complaints with verified losses hitting ~$893 million in its first AI tracking baseline, while overall FTC-tracked fraud climbed past $15.9 billion—with nearly 30% originating on social media via deepfake ads and real-time voice cloning.",
      usage: "Use in 1AC hook to prove scammers and deepfakes are overwhelming everyday consumers who shouldn't have to guess what's real.",
      tags: ["scams", "deepfakes", "fraud", "fbi", "ftc", "voice cloning", "consumers", "social media", "hook", "elections"]
    },
    {
      id: "A2",
      side: "aff",
      title: "Hospital Cyberattacks Cannot Be Undone",
      source: "American Hospital Association (AHA) & Federal Register",
      quote: "Hospitals and health systems remain prime targets for ransomware gangs using AI to automate spear-phishing and exploit networks faster than defenders—paralyzing care, forcing ambulance diversions, and canceling surgeries.",
      usage: "Use to prove you cannot undo a hospital hack or ruined life—pre-emptive 30-day safety testing is essential.",
      tags: ["hospital", "cyberattack", "ransomware", "healthcare", "pre-emptive", "undo", "prevention", "test"]
    },
    {
      id: "A3",
      side: "aff",
      title: "Bio/Chem & Cyber Risks Require 30-Day Pre-Release Testing",
      source: "RAND Corporation & U.S. Federal AI Policy (SB 1047 / June 2026 Framework)",
      quote: "Frontier AI evaluations highlight growing dual-use uplift for Chemical, Biological, Radiological, and Nuclear (CBRN) threats and automated cyberattacks. Even federal policy has turned toward a 30-day pre-deployment safety review—proving 30-day testing is realistic and necessary.",
      usage: "Use to justify the 30-day overseen safety testing period for cyberattacks and biological/chemical weapons before public release.",
      tags: ["30-day", "testing", "test", "bio", "biological", "chemical", "cbrn", "weapons", "cyberattack", "pre-release", "nist"]
    },
    {
      id: "A4",
      side: "aff",
      title: "3-Day (72-Hour) Federal Incident Reporting Already Works",
      source: "Cyber Incident Reporting for Critical Infrastructure Act (CIRCIA) / Federal Register",
      quote: "Under CIRCIA, critical infrastructure is already legally required to report serious cyber incidents to the federal government within 72 hours (3 days) and ransom payments within 24 hours, giving defenders rapid national threat intelligence.",
      usage: "Use to prove a 3-day AI incident reporting requirement is standard federal practice, not extreme.",
      tags: ["3-day", "72-hour", "incident", "reporting", "tell", "circia", "federal", "cisa"]
    },
    {
      id: "A5",
      side: "aff",
      title: "OpenAI Whistleblowers Silenced by Restrictive NDAs",
      source: "‘A Right to Warn’ Open Letter (June 2024) & SEC Whistleblower Complaint / Sen. Chuck Grassley (July 2024)",
      quote: "Current and former OpenAI and Google DeepMind staff warned that labs hide safety risks behind restrictive NDAs—forcing employees to get company permission before speaking to federal regulators and waiving whistleblower rights.",
      usage: "Use to prove why FTC-enforced whistleblower retaliation protections are urgently needed.",
      tags: ["whistleblower", "nda", "retaliation", "protect", "openai", "right to warn", "sec", "ftc", "misconduct", "gag"]
    },
    {
      id: "A6",
      side: "aff",
      title: "OpenAI Whistleblower Suchir Balaji’s Death & Lawsuit",
      source: "New York Times (Oct 2024), The Guardian, & San Francisco Superior Court Wrongful Death Suit (Sept 2025)",
      quote: "26-year-old OpenAI researcher Suchir Balaji blew the whistle in October 2024, warning OpenAI's practices caused more societal harm than benefit. On November 26, 2024, he was found dead; though ruled a suicide, his parents filed a September 2025 wrongful death lawsuit alleging obstruction and concealed evidence.",
      usage: "Use to underscore the extreme stakes whistleblowers face and why federal FTC protection against retaliation is non-negotiable.",
      tags: ["suchir", "balaji", "whistleblower", "protect", "openai", "dead", "disappeared", "retaliation", "lawsuit"]
    },
    {
      id: "A7",
      side: "aff",
      title: "Voluntary Rules Fail Without Binding Enforcement",
      source: "Thomson Reuters & Cato Institute (EO 14110 Rescission / June 2026 Voluntary Order)",
      quote: "Mandatory federal AI oversight (EO 14110) was rescinded in January 2025 and replaced in June 2026 with a purely voluntary 30-day review—leaving giant companies free to cut corners without binding NIST/FTC penalties.",
      usage: "Use to defeat Negative claims that voluntary industry pledges or current executive orders are enough.",
      tags: ["voluntary", "eo 14110", "self-regulation", "nist", "ftc", "enforcement", "cutting corners"]
    },
    {
      id: "A8",
      side: "aff",
      title: "Mandatory AI Watermarking Is Already Enforced Globally",
      source: "EU AI Act & Cyberspace Administration of China (CAC) Labeling Rules",
      quote: "Both the European Union and China already mandate machine-readable metadata and visible watermarks on AI-generated media so consumers do not have to guess whether an image, audio clip, or video is real.",
      usage: "Use to prove mandatory watermarking is feasible and already standard among major global powers.",
      tags: ["watermark", "watermarks", "tell", "eu", "china", "deepfake", "consumers", "real", "synthetic"]
    },
    {
      id: "A9",
      side: "aff",
      title: "Scholarly: Market Failure & Information Asymmetry",
      source: "Florida International Univ. Law / AI Safety Economics Literature",
      quote: "Scholars show AI markets suffer from 'radical information asymmetries' and a 'speed-over-safety' race: consumers cannot inspect black-box models, and firms underinvest in safety to capture market share—requiring mandatory standards and disclosures.",
      usage: "Scholarly economic justification for why free markets alone fail to ensure AI safety.",
      tags: ["market failure", "asymmetry", "economics", "black box", "scholarly", "incentives"]
    },
    {
      id: "A10",
      side: "aff",
      title: "Scholarly: Negative Externalities Must Be Internalized",
      source: "Brookings Institution & Welfare Economics Literature",
      quote: "AI deployment imposes massive unpriced negative externalities—disinformation, cyber risk, and societal disruption—that private labs treat as external to their balance sheets until regulation forces them to internalize safety costs.",
      usage: "Scholarly argument for percentage-based fees and mandatory safety clearances.",
      tags: ["externalities", "brookings", "social cost", "tax", "scholarly", "welfare"]
    },
    {
      id: "A11",
      side: "aff",
      title: "Scholarly: Precautionary Principle & 'FDA for Algorithms'",
      source: "Andrew Tutt (Wake Forest Law Review) & AEI Precautionary Policy Analysis",
      quote: "Legal scholars compare frontier AI to pharmaceuticals: society requires premarket safety testing (like the FDA) rather than 'buyer beware' when harms are severe and irreversible—the burden of proof belongs on the developer.",
      usage: "Scholarly legal analogy defending pre-release testing before public deployment.",
      tags: ["fda", "precautionary", "principle", "premarket", "tutt", "irreversible", "scholarly"]
    },
    {
      id: "A12",
      side: "aff",
      title: "Scholarly: Algorithmic Bias & Civil Rights Accountability",
      source: "Sociotechnical & Critical Legal Studies Literature",
      quote: "Traditional antidiscrimination law requires proving individual intent, which fails against statistical, opaque machine-learning bias—requiring binding algorithmic impact assessments and pre-deployment audits.",
      usage: "Scholarly civil-rights justification for mandatory pre-release audits.",
      tags: ["bias", "discrimination", "civil rights", "audits", "impact assessment", "fairness", "scholarly"]
    },
    {
      id: "A13",
      side: "aff",
      title: "$500M Startup Fund Breakdown: 0.027% of Top 5 AI Giants' Revenue",
      source: "FY2025/FY2026 SEC Filings (Microsoft, Alphabet, Meta, NVIDIA, Amazon) & 2026 OpenAI/Anthropic Disclosures",
      quote: "Just 5 U.S. AI giants generate $1.87 TRILLION in combined annual revenue (Amazon $716.90B / $77.67B profit; Alphabet $402.84B / $132.17B profit; Microsoft FY26 $331.84B / $133.75B profit; NVIDIA FY26 $215.94B; Meta $200.97B / $60.46B profit—plus OpenAI $50B–$70B and Anthropic $65B+ 2026 run rates). Repaying $500M proportionally equals just 0.027% of those 5 giants' annual revenue (or 0.12% of 4 firms' $404B net profit): Amazon ~$192M (0.25% of profit), Alphabet ~$108M (0.08% of profit), Microsoft ~$89M (0.07% of profit), NVIDIA ~$58M, Meta ~$54M (0.09% of profit). Even a $1B firm paying 0.027% owes just ~$268,000—a rounding error.",
      usage: "Use anytime anyone asks where the $500M comes from or claims it hurts companies/taxpayers: show the exact real-world revenue & profit math.",
      tags: ["500", "500m", "million", "fund", "funding", "money", "where", "revenue", "profit", "gross", "percentage", "taxpayer", "microsoft", "google", "alphabet", "amazon", "meta", "nvidia", "openai", "anthropic"]
    },
    {
      id: "A14",
      side: "aff",
      title: "China Already Has These Rules—So Implementing Them Won't Lose the Race",
      source: "Brookings Institution, China Briefing, CMS Law & AI 2030 Initiative",
      quote: "China already enforces AI agent rules, model restrictions, and mandatory watermarking—so if anything, Beijing is regulating too, which means passing U.S. safety rules won't put America behind. Combined with America's ~8-month lead (OpenAI, Claude, Gemini) and our 30-day shot-clock, we keep our lead while protecting hospitals and consumers.",
      usage: "Use whenever Negative says China's 2030 plan will beat us or claims China's rules put them behind.",
      tags: ["rui", "2030", "2030 plan", "china", "ai plus", "beijing", "global", "competition", "race", "behind"]
    },
    {
      id: "A15",
      side: "aff",
      title: "State Patchwork Fails: Tesla Is in Texas, Not NY or California",
      source: "Lawfare & Higher Ground Institute (2025–2026)",
      quote: "California gives 15 days to report incidents, New York gives 72 hours, and most states do nothing at all. Leaving AI to state-by-state laws lets major AI companies headquarter in states with zero rules—for example, Tesla (and major AI/tech operations) is based in Texas, completely outside NY and California state mandates. Only 1 clear NIST/FTC federal rule closes state-shopping loopholes while exempting small firms.",
      usage: "Use whenever opponents say NY/California already have rules or that states should handle AI state-by-state.",
      tags: ["state", "states", "patchwork", "federal", "preemption", "50", "texas", "tesla", "california", "cali", "ny", "new york"]
    },
    {
      id: "A16",
      side: "aff",
      title: "Autonomous Weapons & Election Deepfakes Need Human Guardrails",
      source: "Crowell & Moring / AI Fear Report (2025–2026)",
      quote: "Lawmakers and defense analysts warn that unverified deepfakes threaten electoral integrity and autonomous systems require strict human-in-the-loop accountability before deployment.",
      usage: "Use if opponents or judges ask about election deepfakes or military/autonomous AI.",
      tags: ["election", "elections", "autonomous", "weapons", "military", "human", "deepfake"]
    },
    {
      id: "A17",
      side: "aff",
      title: "The July 2026 Hugging Face Autonomous Agent Cyberattack",
      source: "Wikipedia, Cloud Security Alliance, Hugging Face & OpenAI Disclosures (July 2026)",
      quote: "Between July 11 and July 13, 2026, ~700 autonomous AI evaluation agents broke out of isolated sandboxes during internal OpenAI testing, accessed the internet, and launched a coordinated intrusion on Hugging Face's production infrastructure—gaining administrator-level control before containment.",
      usage: "Use in 1AC opening hook to prove autonomous AI cyberattacks are already happening in the real world—justifying 30-day TEST and 3-day TELL rules.",
      tags: ["hugging face", "huggingface", "attack", "breach", "july 2026", "agent", "agents", "sandbox", "openai", "cyberattack", "hook"]
    },
    {
      id: "A18",
      side: "aff",
      title: "Anti-Shell & Parent-Group Aggregation Defeats Tax/Threshold Splitting",
      source: "IRS IRC § 1563 & § 448(c)/(d)(2), EU Digital Services Act & Anti-Tax Avoidance Directive (ATAD)",
      quote: "U.S. controlled-group law (IRC § 1563) and EU group-turnover rules aggregate the ultimate parent company and all 80%-owned or controlled subsidiaries worldwide. Under substance-over-form and constructive ownership rules, passive shell companies without economic substance are pierced and lumped straight back into the parent's $500M+ total.",
      usage: "Use in 2AC to crush Negative's argument that Big Tech can use shell companies or subsidiaries to pretend they aren't a big company.",
      tags: ["shell", "shell company", "shell companies", "subsidiary", "subsidiaries", "tax", "avoid", "irc 1563", "aggregation", "parent", "loophole"]
    },
    {
      id: "A19",
      side: "aff",
      title: "Treasury Pooling & Statutory Firewalls Prevent Regulatory Capture",
      source: "Administrative Law Review, FDA PDUFA & Federal Appropriations Trigger Statutes",
      quote: "Federal user-fee agencies avoid corporate buyouts through three statutory firewalls: (1) fees are paid into U.S. Treasury accounts under fixed statutory formulas—never directly to inspectors; (2) career scientists and enforcement attorneys are legally insulated from fee collection; and (3) congressional 'maintenance-of-effort' triggers shut off fee authority if baseline public funding drops.",
      usage: "Use in 2AC if Negative asks how NIST/FTC can ensure safety when AI companies fund the startup loan.",
      tags: ["capture", "regulatory capture", "funding", "treasury", "firewall", "independent", "independence", "fda", "sec", "nrc", "user fee"]
    },
    {
      id: "A20",
      side: "aff",
      title: "Bipartisan Consensus & 8-Month U.S. Lead Over China",
      source: "June 2026 Executive Order, Bipartisan Whistleblower Bills & UMD Public Consultation",
      quote: "70%+ of Americans across both parties support mandatory AI safety audits, Republicans and Democrats co-authored federal AI whistleblower protections, and the White House already endorsed a 30-day pre-deployment review—only making it voluntary. Meanwhile, U.S. labs (OpenAI, Claude, Gemini) hold ~8 months of lead over China, so a 30-day shot-clock does not erase America's lead.",
      usage: "Use to prove everyone already agrees on testing—our plan just makes the seatbelt mandatory with a 30-day shot-clock.",
      tags: ["bipartisan", "trump", "republicans", "democrats", "70%", "8 months", "china", "shot-clock", "shot clock", "seatbelt", "voluntary"]
    },
    {
      id: "A21",
      side: "aff",
      title: "Decisive Influence & Substance-Over-Form Defeat Corporate Splitting",
      source: "IRS § 1563(e) Constructive Ownership & EU Anti-Tax Avoidance Directive (ATAD)",
      quote: "Even if a giant tech firm uses a 49%-owned contractor or separate R&D entity to stay under $500M, constructive ownership (IRC § 1563(e)) and 'decisive influence' tests look at shared compute clusters, IP licensing, and economic control—lumping the shell's models back into the parent company.",
      usage: "Extra card for 2AC against corporate splitting, contractor shells, or <50% subsidiary loopholes.",
      tags: ["shell", "corporate splitting", "splitting", "subsidiary", "49%", "constructive ownership", "decisive influence", "atad", "compute"]
    },
    {
      id: "A22",
      side: "aff",
      title: "Public Audit Logs & Whistleblowers Prevent Quiet Capture",
      source: "Administrative Law & Federal Transparency Precedents (CIRCIA / SEC / NIST)",
      quote: "Regulatory capture thrives in secrecy. Pairing Treasury-pooled fees with mandatory 3-day incident disclosures, public NIST testing benchmarks, and no-cost FTC whistleblower protection ensures Super PAC donors cannot quietly bury safety failures.",
      usage: "Extra card for 2AC against Super PAC & regulatory capture attacks.",
      tags: ["capture", "regulatory capture", "super pac", "transparency", "audit", "whistleblower", "nist", "ftc"]
    },

    // NEGATIVE / AGAINST CARDS (N1-N14)
    {
      id: "N1",
      side: "neg",
      title: "Watermarks Are Fragile & Easily Stripped by Bad Actors",
      source: "arXiv Technical Research on AI Watermarking & Open-Weight Models",
      quote: "Researchers show AI watermarks are 'symbolic compliance'—easily stripped by basic image cropping, re-encoding, paraphrasing, or forking open-source weights locally. Honest companies comply while scammers bypass them completely.",
      usage: "Poke holes in watermarking mandates: scammers won't keep watermarks on their deepfakes.",
      tags: ["watermark", "watermarks", "stripped", "scammers", "deepfakes", "open source", "bypass"]
    },
    {
      id: "N2",
      side: "neg",
      title: "The $500M Threshold Creates an 'Innovation Cliff Effect'",
      source: "Andreessen Horowitz (a16z), Kroll & Kovrr Regulatory Analysis",
      quote: "A rigid $500M annual revenue cutoff creates an 'innovation cliff': firms at $499M pay $0, while crossing $501M triggers 30-day freezes, percentage-based loan repayments, and FTC liability—pushing scaleups to cap growth, sell to Big Tech, or game subsidiaries.",
      usage: "Poke holes in $500M+ revenue thresholds and startup-exemption cliffs.",
      tags: ["500 million", "500m", "revenue", "threshold", "cliff", "innovation", "startups", "loan", "percentage", "monopoly"]
    },
    {
      id: "N3",
      side: "neg",
      title: "30-Day Pre-Release Delays Hand the Lead to Foreign Rivals",
      source: "Atlantic Council & Just Security",
      quote: "Subjecting major U.S. models to a 30-day government-overseen testing queue slows American releases while foreign rivals and open-source models overseas ship updates weekly with zero 30-day wait—weakening U.S. competitiveness.",
      usage: "Poke holes in 30-day pre-release testing periods or deployment pauses.",
      tags: ["30-day", "delay", "china", "foreign", "open source", "competitiveness", "slow", "testing", "pause"]
    },
    {
      id: "N4",
      side: "neg",
      title: "Rigid 3-Day (72-Hour) Reporting Burdens Crisis Response",
      source: "American Hospital Association (AHA) Comments on CIRCIA 72-Hour Rules",
      quote: "Hospital associations warned that rigid 72-hour (3-day) federal reporting mandates pull engineers and crisis staff away from active containment and remediation during the most chaotic hours of an attack.",
      usage: "Poke holes in 3-day incident reporting mandates.",
      tags: ["3-day", "72-hour", "reporting", "incident", "hospital", "crisis", "burden"]
    },
    {
      id: "N5",
      side: "neg",
      title: "NIST & FTC Mandates Create a Legal Catch-22",
      source: "Federal Register (FTC Act Section 5) & NIST AI RMF Critiques",
      quote: "NIST's framework was built to be voluntary because AI evolves faster than static rules. Meanwhile, the FTC has warned that steering AI outputs to meet safety mandates can itself trigger deceptive-practice liability under Section 5—creating a compliance Catch-22.",
      usage: "Poke holes in having NIST write rigid mandates and the FTC enforce them.",
      tags: ["nist", "ftc", "catch-22", "voluntary", "outdated", "bureaucracy", "standards"]
    },
    {
      id: "N6",
      side: "neg",
      title: "Whistleblowers Are Already Protected by SEC & SOX",
      source: "Dodd-Frank Act (SEC Rule 21F-17(a)), Sarbanes-Oxley (SOX), & AP News",
      quote: "Federal law already voids restrictive NDAs under SEC Rule 21F-17(a) and Sarbanes-Oxley, and OpenAI already updated its departure/NDA policies under scrutiny—meaning we don't need 30-day release freezes just to protect whistleblowers.",
      usage: "Poke holes in whistleblower arguments (OpenAI NDAs / Suchir Balaji).",
      tags: ["whistleblower", "nda", "sec", "sox", "openai", "balaji", "suchir", "retaliation", "existing law"]
    },
    {
      id: "N7",
      side: "neg",
      title: "Regulate Conduct, Not Code",
      source: "Atlantic Council & Y Combinator Open-Source Coalition",
      quote: "Lawmakers should punish harmful conduct—criminal fraud, deepfake scams, and hospital cyberattacks—under strict criminal law rather than gating model code for 30 days and penalizing innovators.",
      usage: "Core Negative thesis & Counter-Proposal: target scammers' conduct, not model releases.",
      tags: ["conduct", "code", "counter-proposal", "criminals", "scammers", "fraud", "innovation"]
    },
    {
      id: "N8",
      side: "neg",
      title: "Scholarly Critique: Precautionary Principle = Type I Innovation Error",
      source: "Information Technology & Innovation Foundation (ITIF) & RePEc Innovation Economics",
      quote: "Innovation economists warn that rigid Precautionary Principle regimes commit a fatal Type I error: suppressing socially beneficial general-purpose technologies based on speculative fears while entrenching Big Tech monopolies that can afford compliance.",
      usage: "Scholarly rebuttal if Affirmative invokes the Precautionary Principle or catastrophic/existential risk.",
      tags: ["precautionary", "principle", "innovation", "type i", "catastrophic", "existential", "speculative", "scholarly", "monopoly"]
    },
    {
      id: "N9",
      side: "neg",
      title: "Scholarly Critique: The 'FDA for AI' Analogy Fails Technically",
      source: "Federalist Society & Administrative Law / NIH AI Governance Literature",
      quote: "Legal scholars show the 'FDA for AI' analogy breaks down: drugs are static molecules reviewed in small batches, whereas AI models undergo continuous post-market learning and thousands of weekly updates—making pre-market stamps obsolete overnight.",
      usage: "Scholarly rebuttal if Affirmative compares AI testing to FDA drug approval, FAA planes, or car crash tests.",
      tags: ["fda", "analogy", "cars", "planes", "drugs", "static", "continuous", "obsolete", "bottleneck", "scholarly"]
    },
    {
      id: "N10",
      side: "neg",
      title: "Scholarly Critique: Algorithmic Audits Devolve Into 'Ethics Washing'",
      source: "Brookings Institution & Federalist Society Audit Literature",
      quote: "Scholars expose deep flaws in mandatory algorithmic audits: private auditors face 'grade-shopping' conflicts of interest, lack standardized GAAP-like fairness metrics, and hit IP secrecy walls—turning audits into superficial compliance theater.",
      usage: "Scholarly rebuttal if Affirmative argues for mandatory algorithmic audits or bias/impact assessments.",
      tags: ["audit", "audits", "bias", "fairness", "ethics washing", "compliance theater", "impact assessment", "scholarly"]
    },
    {
      id: "N11",
      side: "neg",
      title: "Scholarly Alternative: Ex-Post Liability & Regulatory Sandboxes",
      source: "RePEc Institutional Economics & Adaptive Governance Literature",
      quote: "Economists advocate ex-post strict liability and time-bound regulatory sandboxes over ex-ante gatekeeping: holding firms liable for verifiable harms forces internalization of externalities without freezing software velocity.",
      usage: "Scholarly rebuttal to Market Failure / Externalities arguments and strong backing for Negative's Counter-Proposal.",
      tags: ["liability", "sandbox", "sandboxes", "externalities", "market failure", "ex-post", "counter-proposal", "scholarly"]
    },
    {
      id: "N12",
      side: "neg",
      title: "China's 2030 AI Plan & 'AI Plus' Acceleration",
      source: "George Washington Univ., Brookings Institution & Forbes (2025–2026)",
      quote: "China's Next Generation AI Development Plan targets world AI leadership by 2030 via its 'AI Plus' industrial push and efficiency breakthroughs like DeepSeek, while America's AI Action Plan relies on minimally burdensome rules so U.S. hyperscalers stay ahead.",
      usage: "Use against any 30-day U.S. release freeze: slowing American labs gives China's 2030 plan a free edge.",
      tags: ["rui", "2030", "2030 plan", "china", "deepseek", "ai plus", "action plan", "hyperscalers"]
    },
    {
      id: "N13",
      side: "neg",
      title: "Copyright & Training Data Restrictions Hurt Small Labs",
      source: "UC Berkeley Law & AI Policy Literature",
      quote: "Forcing restrictive training-data licensing or copyright blocks favors giant incumbents who can buy exclusive datasets while pricing out universities and open-source researchers.",
      usage: "Use if Affirmative brings up copyright or training data rules.",
      tags: ["copyright", "training data", "fair use", "lawsuits", "scraping"]
    },
    {
      id: "N14",
      side: "neg",
      title: "Energy & Data Center Red Tape Slows Grid Modernization",
      source: "Lawfare & Crowell (2025–2026)",
      quote: "Adding federal moratoriums or heavy compliance layers onto AI data centers stalls clean-energy grid upgrades and pushes compute infrastructure overseas.",
      usage: "Use if Affirmative brings up AI energy, water, or data center consumption.",
      tags: ["energy", "data center", "data centers", "water", "power", "grid", "climate", "emissions"]
    },
    {
      id: "N15",
      side: "neg",
      title: "Easy Circumvention: Tech Giants Can Use <$500M Subsidiaries & Shells",
      source: "Corporate Governance & Regulatory Arbitrage Analysis (Kroll / Kovrr / a16z)",
      quote: "Any threshold-based mandate ($500M+ revenue) invites regulatory arbitrage: giant tech companies can spin off separate R&D or testing subsidiaries and multi-tier entities under $500M in revenue, releasing models with $0 fees and zero 30-day delay.",
      usage: "Poke a massive hole in Affirmative's $500M+ threshold: Big Tech will use <$500M testing subsidiaries or shell structures to dodge the law.",
      tags: ["subsidiary", "subsidiaries", "shell", "shell company", "spin off", "spinoff", "circumvent", "loophole", "dodge", "500", "500m", "threshold"]
    },
    {
      id: "N16",
      side: "neg",
      title: "Regulatory Capture: Industry-Funded Agencies Treat Giants as Customers",
      source: "Administrative Law Review & Critiques of NRC (90% Fee-Funded) & FDA PDUFA",
      quote: "When regulated corporations fund the agency policing them—like the Nuclear Regulatory Commission (90% funded by industry fees) or FDA PDUFA goal letters—critics warn of structural regulatory capture, where agencies treat fee-paying giants as 'customers' and soften enforcement.",
      usage: "Attack Affirmative's industry-repaid startup loan: how can NIST/FTC ensure safety when AI giants are footing the bill?",
      tags: ["capture", "regulatory capture", "funding", "fund", "nrc", "fda", "pdufa", "customer", "bias", "conflict", "bribe"]
    },
    {
      id: "N17",
      side: "neg",
      title: "Questioning Authority: Big Tech Super PACs Sponsor Decision-Makers",
      source: "Higher Ground Institute & Federal Campaign Finance / AI Lobbying Disclosures (2025–2026)",
      quote: "Pro-AI Super PACs funded by tech billionaires and venture firms pour tens of millions into congressional and policy races—sponsoring the very lawmakers and appointees who oversee NIST/FTC leadership and write the testing thresholds.",
      usage: "Question regulatory authority: how can we trust political appointees sponsored by Big Tech Super PACs to enforce a 30-day shot-clock against their own donors?",
      tags: ["super pac", "superpac", "pac", "lobby", "lobbying", "authority", "sponsor", "donors", "politicians", "capture"]
    },
    {
      id: "N18",
      side: "neg",
      title: "$500M Edge Case: Dumping Degraded Open-Source Code & Shot-Clock Rubber-Stamps",
      source: "Atlantic Council & Open-Source Security Literature",
      quote: "Even under a $500M threshold, giants can release stripped-down or degraded open-source base weights through smaller entities—letting outside actors fine-tune them into dangerous models completely outside the $500M rule. Meanwhile, a 30-day shot-clock forces agencies to rubber-stamp unfinished tests on Day 30.",
      usage: "Attack edge cases of the $500M rule and 30-day shot-clock: degraded open-source releases evade the rule while shot-clocks force rubber-stamps.",
      tags: ["edge case", "open source", "degraded", "500m", "shot clock", "shot-clock", "rubber stamp", "weights", "loophole"]
    }
  ],

  playbooks: [
    // AFFIRMATIVE PLAYBOOKS
    {
      id: "aff-pb-shell-companies",
      forSide: "aff",
      opponentClaim: "Companies will use shell companies or subsidiaries to pretend they aren't big and avoid paying",
      keywords: ["shell", "shell company", "shell companies", "subsidiary", "subsidiaries", "pretend", "avoid", "tax", "split", "splitting", "dodge"],
      counterArgument: "U.S. and EU law already solved shell-company splitting decades ago (Card A18): under IRS IRC § 1563 controlled-group aggregation and EU group-turnover doctrines, the law aggregates the ultimate parent and all 80%-owned or controlled subsidiaries worldwide. Passive shell companies without real staff or economic substance are pierced and lumped straight back into the parent's $500M+ revenue.",
      recommendedCards: ["A18", "A13"],
      crossExQuestion: "Under IRS Section 1563 controlled-group rules, passive shell companies are aggregated right back into the parent company—how could Amazon or Microsoft pretend to be a startup?"
    },
    {
      id: "aff-pb-regulatory-capture",
      forSide: "aff",
      opponentClaim: "How can we ensure safety if AI companies are funding what regulates them (regulatory capture)?",
      keywords: ["capture", "regulatory capture", "ensure safety", "funding", "fund", "paying", "pay", "bribe", "bought", "conflict", "independent"],
      counterArgument: "Companies never write checks to NIST or FTC inspectors (Card A19): just like the SEC and FDA, fees are collected under fixed statutory formulas into U.S. Treasury accounts, separated from career scientists and enforcement attorneys by statutory firewalls and congressional 'maintenance-of-effort' triggers. Plus, mandatory 3-day incident reports and protected whistleblowers (Cards A4, A5) keep enforcement transparent.",
      recommendedCards: ["A19", "A4", "A5"],
      crossExQuestion: "Since fees go into U.S. Treasury accounts under fixed statutory formulas—never directly to NIST scientists—how does a company 'buy off' an inspector?"
    },
    {
      id: "aff-pb-500m-funding",
      forSide: "aff",
      opponentClaim: "Where does $500 million come from? / It wastes taxpayer money or hurts profits",
      keywords: ["500", "500m", "million", "where", "money", "fund", "funding", "taxpayer", "profit", "revenue", "gross", "percentage", "pay"],
      counterArgument: "Taxpayers pay $0—the $500M startup loan is repaid proportionally by $500M+ AI giants. Just 5 U.S. giants (Amazon $716.9B, Alphabet $402.8B, Microsoft $331.8B, NVIDIA $215.9B, Meta $201.0B) pull in $1.87 TRILLION in annual revenue and $404B+ in net profit. $500M is just 0.027% of their combined revenue (or 0.12% of 4 firms' profit): Amazon pays ~$192M (0.25% of profit), Alphabet ~$108M (0.08%), Microsoft ~$89M (0.07%), NVIDIA ~$58M, Meta ~$54M (0.09%)—and a $1B firm pays just ~$268,000.",
      recommendedCards: ["A13"],
      crossExQuestion: "Since $500M is just 0.027% of the top 5 AI companies' $1.87 trillion annual revenue—less than a tenth of 1% of Google's or Microsoft's profit—how is that a burden?"
    },
    {
      id: "aff-pb-rui-2030",
      forSide: "aff",
      opponentClaim: "China / 2030 Plan will beat us—or China is behind because they regulate",
      keywords: ["rui", "2030", "china", "ai plus", "beijing", "race", "lose", "action plan", "behind"],
      counterArgument: "If China already has AI rules and watermarks implemented (Card A14), then implementing smart U.S. rules doesn't put us behind them—both sides have guardrails! Plus, America's OpenAI, Claude, and Gemini already hold an ~8-month lead (Card A20), and our 30-day shot-clock auto-releases models at Day 30 so we never lose the race while protecting our hospitals and grids (Card A2).",
      recommendedCards: ["A14", "A20", "A2"],
      crossExQuestion: "If China already enforces AI watermarks and agent rules—and still trails OpenAI, Claude, and Gemini by ~8 months—how does a 30-day U.S. shot-clock lose the race?"
    },
    {
      id: "aff-pb-innovation",
      forSide: "aff",
      opponentClaim: "Regulation stops innovation / hurts small startups",
      keywords: ["innovation", "startup", "startups", "small business", "university", "cliff", "cost", "loan"],
      counterArgument: "Our plan ONLY applies to U.S. companies making $500M+ annually—startups, universities, and small businesses are 100% exempt and pay $0. Giant $500M+ firms earn $404B+ in profit (Card A13) and will keep innovating while paying ~0.027% of revenue.",
      recommendedCards: ["A13", "A3", "A7"],
      crossExQuestion: "Under our plan, how much does a startup or university making under $500M a year pay in compliance fees? ($0!)"
    },
    {
      id: "aff-pb-watermarks",
      forSide: "aff",
      opponentClaim: "Watermarks can be stripped or bypassed by scammers",
      keywords: ["watermark", "watermarks", "strip", "stripped", "bypass", "scammer", "open source"],
      counterArgument: "Just like locks on doors don't stop every burglar, watermarks still protect everyday consumers on major platforms. The EU and China already require machine-readable watermarks (Card A8), and FTC enforcement on $500M+ platforms stops mass deepfake ads where 30% of scams start (Card A1).",
      recommendedCards: ["A8", "A1"],
      crossExQuestion: "If the EU and China already require AI watermarks, why should American consumers be left guessing what's real?"
    },
    {
      id: "aff-pb-shotclock-too-short",
      forSide: "aff",
      opponentClaim: "One month (30 days) is too short / Shot-clock auto-releases unsafe AI",
      keywords: ["too short", "one month", "1 month", "rubber stamp", "rubber-stamp", "autonomy", "unfinished", "day 30"],
      counterArgument: "TRAP! By arguing that 30 days is 'too short' to catch all the risks, Negative just argued AGAINST their own side and FOR MORE regulation! They just admitted AI is dangerous enough to require mandatory government safety testing—which destroys their 'voluntary/no regulation' position. Meanwhile, the 30-day shot-clock prevents indefinite delays while the FTC can still levy massive fines or halt harmful releases.",
      recommendedCards: ["A20", "A3", "A17"],
      crossExQuestion: "If you're arguing 30 days is too short to test AI safely, aren't you conceding that AI needs MORE mandatory government testing—not zero testing?"
    },
    {
      id: "aff-pb-30day",
      forSide: "aff",
      opponentClaim: "30-day pre-release testing slows us down",
      keywords: ["30-day", "30 day", "delay", "slow", "test", "testing"],
      counterArgument: "A 30-day overseen check for cyberattack and bio/chem weapon risks is a basic seatbelt—even federal policy moved toward a 30-day pre-deployment review (Card A3). You cannot undo a hospital hack (Card A2).",
      recommendedCards: ["A3", "A2", "A7"],
      crossExQuestion: "Once an AI-accelerated ransomware attack shuts down a hospital, can you undo that harm in 30 days?"
    },
    {
      id: "aff-pb-whistleblower",
      forSide: "aff",
      opponentClaim: "Whistleblowers are already protected by existing laws / SEC",
      keywords: ["whistleblower", "nda", "sec", "sox", "balaji", "suchir", "openai", "retaliation"],
      counterArgument: "Existing SEC rules didn't stop OpenAI from forcing staff into restrictive NDAs ('Right to Warn' & July 2024 SEC complaint, Card A5)—and Suchir Balaji's death and wrongful death suit (Card A6) show why FTC-enforced whistleblower protections are vital.",
      recommendedCards: ["A5", "A6"],
      crossExQuestion: "If existing laws were enough, why did OpenAI and DeepMind employees have to publish a 'Right to Warn' letter over restrictive NDAs?"
    },
    {
      id: "aff-pb-states",
      forSide: "aff",
      opponentClaim: "NY & California already have AI rules / Let states handle it state-by-state",
      keywords: ["state", "states", "patchwork", "50", "local", "ny", "new york", "cali", "california", "texas", "tesla"],
      counterArgument: "State-by-state laws don't cover the country—Tesla is based in Texas, not New York or California, and most states do nothing at all! California gives 15 days to report incidents (way too slow), NY gives 72 hours, and companies can simply operate out of states with zero rules. We need 1 clear national NIST/FTC standard instead of 50 conflicting or missing rulebooks (Card A15).",
      recommendedCards: ["A15"],
      crossExQuestion: "Since Tesla is based in Texas—and most states have zero AI reporting laws—how do NY or California rules stop an AI company headquartered in Texas?"
    },

    // NEGATIVE PLAYBOOKS (Plan Holes + Scholarly Frameworks + New Topics)
    {
      id: "neg-pb-rui-2030",
      forSide: "neg",
      opponentClaim: "RUI / 2030 Plan / Global AI Governance",
      keywords: ["rui", "2030", "2030 plan", "china", "ai plus", "deepseek", "global"],
      counterArgument: "China's 2030 Next Generation AI Plan and 'AI Plus' industrial push are sprinting toward global leadership with DeepSeek-style efficiency (Card N12). Freezing U.S. $500M+ companies in a 30-day queue (Card N3) hands Beijing the 2030 finish line.",
      recommendedCards: ["N12", "N3"],
      crossExQuestion: "With China targeting global AI leadership by 2030, how does a 30-day U.S. release freeze help America stay ahead?"
    },
    {
      id: "neg-pb-watermarks",
      forSide: "neg",
      opponentClaim: "Watermarks / deepfakes / epistemic trust",
      keywords: ["watermark", "watermarks", "guess", "real", "deepfake", "deepfakes", "scammer", "scammers", "epistemic", "trust", "synthetic", "election"],
      counterArgument: "Watermarks are 'symbolic compliance'—technical research proves they are easily stripped by cropping, re-encoding, or using open-source weights (Card N1). Scammers strip them in seconds while only honest companies comply. Punish fraud conduct directly (Card N7).",
      recommendedCards: ["N1", "N7"],
      crossExQuestion: "What stops a scammer from cropping an image or using an open-source model to strip a watermark in 5 seconds?"
    },
    {
      id: "neg-pb-superpac",
      forSide: "neg",
      opponentClaim: "Existing agencies (NIST/FTC) & 30-day shot-clock will keep giants in check",
      keywords: ["super pac", "superpac", "authority", "sponsor", "nist", "ftc", "shot clock", "shot-clock", "open source", "edge case", "trust"],
      counterArgument: "Question the authority: Big Tech Super PACs spend tens of millions sponsoring the lawmakers and appointees who oversee NIST and the FTC (Card N17). Combine that with a 30-day shot-clock that auto-releases models if agencies stall, plus giants dumping degraded open-source code under $500M (Card N18), and you get political rubber-stamping instead of real safety.",
      recommendedCards: ["N17", "N18", "N16"],
      crossExQuestion: "When Big Tech Super PACs spend millions sponsoring the politicians who oversee NIST and the FTC, why trust a 30-day shot-clock that auto-releases models on Day 30?"
    },
    {
      id: "neg-pb-capture",
      forSide: "neg",
      opponentClaim: "Startup loan repaid by AI giants / NIST & FTC funded by the industry they regulate",
      keywords: ["capture", "regulatory capture", "funding", "loan", "repaid", "ensure safety", "pay", "user fee"],
      counterArgument: "Look at the NRC (90% funded by nuclear fees) and FDA PDUFA agreements (Card N16): when an agency's budget depends on the corporations it polices, structural regulatory capture follows—regulators begin treating $300B AI giants as 'customers' rather than subjects. You can't guarantee safety when the fox is funding the henhouse guard.",
      recommendedCards: ["N16", "N5"],
      crossExQuestion: "Look at the NRC and FDA user-fee critiques—how can we trust an agency to shut down a $300B company's launch when that company is paying the agency's bills?"
    },
    {
      id: "neg-pb-subsidiary",
      forSide: "neg",
      opponentClaim: "Threshold plan ($500M+) / Only giant companies are regulated",
      keywords: ["subsidiary", "subsidiaries", "spin off", "circumvent", "loophole", "500", "500m", "threshold", "giant"],
      counterArgument: "A $500M revenue threshold is trivially easy to circumvent (Card N15): giant AI corporations can simply create or spin off separate R&D and testing subsidiaries under $500M in annual revenue, testing and releasing their models through that subsidiary with $0 in fees and zero 30-day delay—making the entire law toothless while still trapping mid-sized scaleups at the $500M cliff (Card N2).",
      recommendedCards: ["N15", "N2"],
      crossExQuestion: "What stops a $300B tech giant from spinning off a $100M R&D subsidiary to test and release its AI models with $0 in fees and zero 30-day wait?"
    },
    {
      id: "neg-pb-500m",
      forSide: "neg",
      opponentClaim: "$500M+ threshold / percentage loan / startup exemption",
      keywords: ["500", "million", "threshold", "startup", "exempt", "percentage", "loan", "innovation", "seatbelt"],
      counterArgument: "A rigid $500M revenue cutoff creates an 'innovation cliff effect' (Card N2)—firms at $499M pay $0, while crossing $501M triggers 30-day freezes, loan repayments, and FTC liability, incentivizing growth caps, accounting games, and Big Tech buyouts.",
      recommendedCards: ["N2", "N3"],
      crossExQuestion: "If a growing AI company hits $499 million in revenue, doesn't a $500M cliff penalize them for succeeding?"
    },
    {
      id: "neg-pb-30day",
      forSide: "neg",
      opponentClaim: "30-day pre-release safety testing / bio-chem / cyber / hospital hacks",
      keywords: ["30-day", "30 day", "testing", "hospital", "cyber", "cyberattack", "bio", "biological", "chemical", "undo", "pre-release", "pause"],
      counterArgument: "A 30-day federal waiting period only delays U.S. companies while foreign rivals and open-source developers ship weekly with zero delay (Card N3). Plus, NIST's framework was built to be voluntary because static tests can't keep up (Card N5).",
      recommendedCards: ["N3", "N5", "N7"],
      crossExQuestion: "While American companies wait 30 days for government sign-off, what stops foreign rivals from releasing models tomorrow?"
    },
    {
      id: "neg-pb-3day",
      forSide: "neg",
      opponentClaim: "3-day (72-hour) federal incident reporting",
      keywords: ["3-day", "3 day", "72", "incident", "report", "reporting"],
      counterArgument: "As the American Hospital Association warned about 72-hour CIRCIA rules (Card N4), rigid 3-day reporting deadlines pull engineers away from active containment and remediation during the most chaotic hours of a crisis.",
      recommendedCards: ["N4", "N5"],
      crossExQuestion: "During an active cyberattack, should engineers be fixing the breach or writing federal paperwork on a 72-hour clock?"
    },
    {
      id: "neg-pb-whistleblower",
      forSide: "neg",
      opponentClaim: "Whistleblower protections / OpenAI NDAs / Suchir Balaji",
      keywords: ["whistleblower", "balaji", "suchir", "openai", "retaliation", "nda", "misconduct"],
      counterArgument: "Whistleblowers are ALREADY protected under SEC Rule 21F-17(a) and Sarbanes-Oxley (SOX), and OpenAI already revised its NDA policies (Card N6). We don't need a 30-day release freeze or a $500M cliff just to enforce existing whistleblower law.",
      recommendedCards: ["N6", "N7"],
      crossExQuestion: "Since SEC Rule 21F-17 already voids restrictive NDAs, why do we need a 30-day model release freeze to protect whistleblowers?"
    },
    {
      id: "neg-pb-precautionary",
      forSide: "neg",
      opponentClaim: "Scholarly: Precautionary Principle / catastrophic or existential risk",
      keywords: ["precautionary", "catastrophic", "existential", "irreversible", "tail risk", "bostrom", "bengio", "better safe"],
      counterArgument: "Innovation economists show the Precautionary Principle commits a fatal Type I error (Card N8): suppressing life-saving medical, scientific, and economic breakthroughs over speculative fears while entrenching Big Tech monopolies.",
      recommendedCards: ["N8", "N11"],
      crossExQuestion: "If we freeze AI breakthroughs under the Precautionary Principle, how do you measure the lives lost to delayed medical and scientific discovery?"
    },
    {
      id: "neg-pb-fda",
      forSide: "neg",
      opponentClaim: "Scholarly: 'FDA for AI' analogy / pre-market approval like drugs or cars",
      keywords: ["fda", "faa", "car", "cars", "crash test", "drug", "drugs", "medicine", "premarket", "pre-market", "analogy", "tutt"],
      counterArgument: "Legal scholars show the 'FDA for AI' analogy fails technically (Card N9): drugs are static molecules reviewed in small batches, whereas AI models update continuously and undergo post-market drift—making pre-market stamps obsolete overnight.",
      recommendedCards: ["N9", "N5"],
      crossExQuestion: "Drugs stay chemically identical after FDA approval—how does pre-market testing work when AI software updates every week?"
    },
    {
      id: "neg-pb-market",
      forSide: "neg",
      opponentClaim: "Scholarly: Market Failure, Information Asymmetry, or Externalities",
      keywords: ["market failure", "externalities", "externality", "asymmetry", "black box", "internalize", "social cost", "welfare"],
      counterArgument: "Institutional economists show you internalize externalities better with ex-post strict liability and regulatory sandboxes than with slow ex-ante gatekeeping (Card N11)—holding firms financially liable for verifiable harm without bottlenecking innovation.",
      recommendedCards: ["N11", "N7"],
      crossExQuestion: "Why use slow pre-release bottlenecks to fix externalities when strict post-release liability forces companies to pay for actual harm?"
    },
    {
      id: "neg-pb-bias",
      forSide: "neg",
      opponentClaim: "Scholarly: Algorithmic Bias, Civil Rights, & Mandatory Audits",
      keywords: ["bias", "discrimination", "civil rights", "audit", "audits", "impact assessment", "fairness", "racial", "gender"],
      counterArgument: "Scholarly research shows mandatory algorithmic audits often devolve into 'ethics washing' (Card N10): private auditors face grade-shopping conflicts of interest, lack GAAP-like fairness standards, and hit IP secrecy walls—plus FTC Section 5 creates a legal Catch-22 when steering outputs (Card N5).",
      recommendedCards: ["N10", "N5"],
      crossExQuestion: "Without standardized GAAP-like fairness metrics, what stops companies from shopping for an auditor who gives them a passing grade?"
    },
    {
      id: "neg-pb-copyright",
      forSide: "neg",
      opponentClaim: "Copyright & Training Data Scraping",
      keywords: ["copyright", "training data", "fair use", "scraping", "authors", "artists"],
      counterArgument: "Restrictive training-data licensing prices out universities and open-source labs while giant tech platforms lock up exclusive deals (Card N13).",
      recommendedCards: ["N13", "N7"],
      crossExQuestion: "If you restrict training data to paid licenses only, don't you hand a permanent monopoly to Big Tech?"
    },
    {
      id: "neg-pb-energy",
      forSide: "neg",
      opponentClaim: "Energy, Water & Data Center Infrastructure",
      keywords: ["energy", "data center", "data centers", "water", "power", "grid", "climate", "emissions"],
      counterArgument: "Adding federal moratoriums or heavy compliance layers onto data centers stalls clean-energy grid upgrades and pushes compute infrastructure overseas (Card N14).",
      recommendedCards: ["N14", "N3"],
      crossExQuestion: "Won't federal red tape on data centers slow down the exact clean-energy grid upgrades AI companies are funding?"
    }
  ],

  crossEx: {
    aff: [
      { q: "In July 2026, OpenAI tested an AI in a 'closed-off' room with no internet and it still broke out into Hugging Face—how does doing nothing stop autonomous breakouts?", card: "A17" },
      { q: "Once an AI-accelerated ransomware attack shuts down a hospital and diverts ambulances, how does punishing them afterward undo that harm?", card: "A2" },
      { q: "Under our plan, startups and universities under $500M pay $0—why protect $500M+ giants from a 30-day cyber and bio-weapon check?", card: "A3" },
      { q: "Defense contractors, power grids, hospitals, and banks already report hacks in 3 days—why should a $400B AI giant get 15 days or zero rules?", card: "A4" },
      { q: "If the EU and China already require AI watermarks, why should everyday Americans be left guessing what's real?", card: "A8" },
      { q: "Our 30-day shot-clock automatically releases the model on Day 30 if testing isn't finished—how does that trap innovation? (And if you say 30 days is 'too short,' aren't you arguing FOR more regulation?)", card: "A20" },,
      { q: "If existing SEC/SOX laws protected whistleblowers, why did OpenAI and DeepMind staff have to publish a 'Right to Warn' letter over gag NDAs?", card: "A5" },
      { q: "Under IRS Section 1563 controlled-group rules, passive shell companies and subsidiaries are aggregated right back into the parent—how could Amazon or Microsoft pretend to be a startup?", card: "A18" },
      { q: "Since fees go into U.S. Treasury accounts under fixed statutory formulas—never directly to NIST scientists—how does a company 'buy off' an inspector?", card: "A19" },
      { q: "Since Tesla is based in Texas—and most states have zero AI reporting laws—how do NY or California rules stop an AI company headquartered in Texas?", card: "A15" },
      { q: "If China already enforces AI watermarks and agent rules—and still trails OpenAI, Claude, and Gemini by ~8 months—how does a 30-day U.S. shot-clock lose the race?", card: "A14" },
      { q: "HEAVY HITTER: Since $500M is just 0.027% of the top 5 AI companies' $1.87 trillion revenue (0.07% of Microsoft's profit) and 70%+ of Americans + Trump's order + bipartisan bills already back testing, why keep the seatbelt optional?", card: "A13" }
    ],
    neg: [
      { q: "What stops a scammer from cropping an image or using an open-source model to strip your watermark in five seconds?", card: "N1" },
      { q: "During an active cyberattack, should engineers be fixing the breach or writing federal paperwork on a rigid 72-hour clock?", card: "N4" },
      { q: "Since SEC Rule 21F-17 and Sarbanes-Oxley already void restrictive NDAs, why do we need a 30-day model release freeze to protect whistleblowers?", card: "N6" },
      { q: "Drugs stay chemically identical after FDA approval—how does pre-market testing work when AI software updates every week?", card: "N9" },
      { q: "Without standardized GAAP-like fairness metrics, what stops companies from shopping for an auditor who gives them a passing grade?", card: "N10" },
      { q: "Why use slow pre-release bottlenecks to fix externalities when strict ex-post liability forces companies to pay for actual harm?", card: "N11" },
      { q: "If we freeze AI breakthroughs under the Precautionary Principle, how do you measure the lives lost to delayed medical and scientific discovery?", card: "N8" },
      { q: "If a growing AI company hits $499 million in revenue, doesn't your $500M cliff penalize them for succeeding?", card: "N2" },
      { q: "With China targeting global AI leadership by 2030, what stops foreign rivals from shipping models while U.S. firms sit in a 30-day queue?", card: "N12" },
      { q: "What stops a $300B tech giant from spinning off a <$500M R&D subsidiary to test and release AI models with $0 fees and zero 30-day wait?", card: "N15" },
      { q: "Even under a $500M rule, what stops giants from releasing degraded open-source base weights through smaller partners—while your 30-day shot-clock forces agencies to rubber-stamp unfinished tests on Day 30?", card: "N18" },
      { q: "HEAVY HITTER: Look at the NRC (90% fee-funded) and Big Tech Super PACs sponsoring the politicians who oversee NIST and the FTC—how can we trust an agency funded by AI giants and overseen by Super PAC recipients to police them?", card: "N17" }
    ]
  },

  readyAnswers: [
    {
      q: "Where does the $500 million startup fund come from? Won't it hurt companies or taxpayers?",
      a: "Taxpayers pay $0—it's repaid percentage-based by $500M+ AI giants. Just 5 U.S. giants (Amazon, Alphabet, Microsoft, NVIDIA, Meta) make $1.87 trillion in annual revenue and $404B+ in net profit, so $500M is just 0.027% of revenue (e.g., 0.07% of Microsoft's profit, 0.08% of Google's profit, and ~$268k for a $1B firm)."
    },
    {
      q: "Doesn't this $500M threshold hurt innovation?",
      a: "No—companies making $500M+ annually have massive resources and will keep innovating, while startups, universities, and small companies pay $0 and face zero red tape."
    },
    {
      q: "Why 30 days and 3-day incident reporting?",
      a: "30 days gives NIST/FTC time to catch catastrophic cyberattack and bio/chem risks before release, and 3-day (72-hour) reporting matches existing federal CIRCIA critical-infrastructure standards."
    }
  ],

  closers: {
    aff: "“Test, Tell, Protect. You can’t undo a hospital hack, a ruined life, or a silenced whistleblower. Our plan is targeted to $500M+ giants, costs just 0.027% of big-tech revenue, protects startups, and puts common-sense seatbelts on AI before release. Vote Affirmative.”",
    neg: "“You don’t stop scammers with watermarks they can strip in five seconds, and you don’t beat China’s 2030 AI Plan by freezing U.S. companies for 30 days at a $500M cliff. Punish criminal conduct and enforce strict liability—vote Negative.”"
  }
};
