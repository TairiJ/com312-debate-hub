// COM312 Argumentation & Debate Portfolio — Artificial Intelligence Regulation
// Rebuilt around user's Affirmative Plan, Adaptive Aff/Neg Strategy, $500M Revenue Math, and Web-Scraped + Scholarly Evidence Base.

window.DEBATE_DATA = {
  topic: "Artificial Intelligence Regulation",
  course: "COM312 Argumentation & Debate Portfolio",

  officialPlan: {
    statement:
      "The United States federal government should require U.S. artificial intelligence companies making $500 million or more annually to watermark all AI-generated content, complete a 30-day overseen pre-release safety test for cyberattack and biological/chemical weapon risks, report serious AI incidents within 3 days, and protect safety whistleblowers from retaliation—with standards set by NIST, enforced by the FTC, and funded by a startup loan repaid on a percentage scale by company size (exempting startups, universities, and small businesses).",
    what: "Four targeted mandates for $500M+ U.S. AI companies: (1) digital watermarks on all AI-generated media, (2) a 30-day overseen pre-release test for cyberattack & bio/chem weapon risks, (3) 3-day federal reporting of serious AI incidents, and (4) FTC-enforced whistleblower retaliation protections.",
    who: "NIST (National Institute of Standards and Technology) sets the safety & watermarking standards; the FTC (Federal Trade Commission) enforces compliance, protects whistleblowers, and levies fines.",
    money: "Federal startup loan ($500M) repaid percentage-based by company size—the bigger the company, the more it pays (~0.027% of annual revenue across just the top 5 U.S. AI giants). Startups, universities, and smaller companies (<$500M/yr) are completely exempt and pay $0."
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
      ruleAlert: "Present your full canned speech. Read the Official Plan clearly so judges can write it down. Pass silent notes only.",
      cues: [
        {
          start: 0,
          end: 60,
          label: "0:00–1:00 | Hook & The Problem",
          text: "Open strong on the reality right now: AI is moving faster than everyday people can keep up with. Scammers are cloning voices, hackers are automating attacks, and hyper-realistic deepfakes are flooding social media where many people genuinely don't have an eye for what's AI and what's real yet. Average consumers shouldn't have to guess whether a video, voice call, or news clip is real—the status quo is actively failing.",
          cards: ["A1"]
        },
        {
          start: 60,
          end: 135,
          label: "1:00–2:15 | Present Your 4-Part Plan & Self-Funding",
          text: "Read the Official One-Sentence Plan slowly so the class judges can write it down. Emphasize three pillars: (1) Who it covers: ONLY U.S. companies making $500M+ annually—startups, universities, and small businesses are 100% exempt. (2) Who enforces: NIST writes the technical benchmarks and the FTC enforces compliance and fines. (3) How it's funded: a $500M startup loan repaid percentage-based by company size—which is roughly 0.027% of combined revenue across just the top 5 U.S. AI giants, costing taxpayers $0.",
          cards: ["A13", "A8"]
        },
        {
          start: 135,
          end: 210,
          label: "2:15–3:30 | Contention 1: Pre-Emptive Safety & Whistleblowers",
          text: "Explain why we must act BEFORE harm happens: you cannot undo a hospital ransomware attack that diverts ambulances, and you cannot undo a ruined life. That is why we require a regulated 30-day pre-release safety test for cyberattack and biological/chemical weapon risks, 3-day incident reporting (matching existing federal CIRCIA rules), and FTC protection for whistleblowers—because OpenAI forced staff into gag NDAs and whistleblower Suchir Balaji's tragic case shows the stakes.",
          cards: ["A2", "A3", "A4", "A5", "A6"]
        },
        {
          start: 210,
          end: 270,
          label: "3:30–4:30 | Contention 2: Protects Innovation & Consumers",
          text: "Pre-empt the Negative's 'regulation stops innovation' attack before they even stand up: our rules only apply to giant companies making at least $500M a year. Those massive corporations have billions in profit and huge engineering teams, so they will continue to innovate—while smaller companies and universities face zero red tape. Meanwhile, mandatory watermarks give consumers clarity, just like in the EU and China.",
          cards: ["A7", "A8", "A13"]
        },
        {
          start: 270,
          end: 300,
          label: "4:30–5:00 | Wrap-Up",
          text: "Bring it home cleanly for the judges: our plan is targeted strictly at $500M+ giants, self-funding at a microscopic 0.027% of big-tech revenue, protects small businesses and whistleblowers, and puts common-sense seatbelts on giant AI models before release.",
          cards: ["A2", "A13"]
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
          text: "Attack feasibility right out of the gate: even if you pass their plan tomorrow, scammers won't obey it. Technical research proves AI watermarks are 'symbolic compliance' that bad actors strip in seconds with cropping or open-source models—while a 30-day government wait only slows down law-abiding U.S. developers as foreign rivals race ahead.",
          cards: ["N1", "N3"]
        },
        {
          start: 60,
          end: 150,
          label: "1:00–2:30 | Contention 1: The $500M Innovation Cliff & Bureaucracy",
          text: "Expose the unintended consequences of their $500M threshold: a rigid revenue cutoff creates an 'innovation cliff effect' where growing scaleups at $499M cap their growth or sell to Big Tech monopolies to avoid 30-day freezes and FTC liability. Meanwhile, NIST was designed to be voluntary, FTC rules create a compliance Catch-22, and rigid 3-day reporting pulls engineers away from fixing active crises.",
          cards: ["N2", "N4", "N5"]
        },
        {
          start: 150,
          end: 210,
          label: "2:30–3:30 | Contention 2: Existing Law & Scholarly Flaws",
          text: "Address whistleblowers and pre-market testing directly: whistleblowers are already protected by federal SEC Rule 21F-17 and Sarbanes-Oxley, so we don't need a 30-day model release freeze to protect workers. And unlike static drugs reviewed by the FDA, AI updates continuously—making pre-market federal stamps obsolete overnight.",
          cards: ["N6", "N9"]
        },
        {
          start: 210,
          end: 300,
          label: "3:30–5:00 | Counter-Proposal (Say 'We counter-propose')",
          text: "Say the exact words 'We counter-propose': instead of 30-day pre-release bottlenecks and a $500M cliff, we counter-propose regulating conduct, not code—imposing strict ex-post liability and massive criminal penalties for AI fraud, deepfake impersonation, and cyberattacks, paired with agile regulatory sandboxes.",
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
      ruleAlert: "Answer cross-ex, rebuild your 4-part plan ($500M+ threshold, NIST+FTC, 30-day cyber/bio test, 3-day reporting, watermarks, whistleblowers), and refute Negative's attacks.",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Answer Cross-Ex & Rebuild", text: "Clarify $500M+ threshold, percentage-based loan payback (Card A13), and why voluntary rules fail (Card A7).", cards: ["A13", "A7"] },
        { start: 90, end: 240, label: "1:30–4:00 | Attack Negative Claims", text: "Use Counter-Prep to answer their attacks on watermarks, 30-day testing, and innovation.", cards: ["A3", "A5", "A8"] },
        { start: 240, end: 300, label: "4:00–5:00 | Crystallize", text: "You can't undo hospital hacks or lost whistleblower lives—prevention beats cleanup.", cards: ["A2", "A6"] }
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
      ruleAlert: "Answer cross-ex, defend your conduct-not-code / ex-post liability approach, and poke holes in Affirmative's 1AC.",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Answer Cross-Ex & Rebuild", text: "Press why punishing criminals & strict liability works better than 30-day freezes.", cards: ["N7", "N11"] },
        { start: 90, end: 240, label: "1:30–4:00 | Poke Holes in Affirmative 1AC", text: "Hit your matched Negative cards against their 1AC contentions.", cards: ["N1", "N2", "N3", "N6"] },
        { start: 240, end: 300, label: "4:00–5:00 | Crystallize", text: "Contrast fast U.S. innovation + targeted accountability vs. rigid federal bottlenecks.", cards: ["N8", "N9"] }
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
          text: "Remind the judges what the vote comes down to: common-sense seatbelts on $500M+ AI giants—costing just 0.027% of their revenue—versus leaving hospitals, consumers, and whistleblowers unprotected until after disaster strikes.",
          cards: ["A2", "A13"]
        },
        {
          start: 45,
          end: 135,
          label: "0:45–2:15 | Summarize Top Two Clashes",
          text: "Pick the two biggest arguments from earlier in the round, remind judges what Negative claimed, and repeat the exact evidence cards that beat them (e.g., A1/A2 on pre-emptive safety, A5/A6 on whistleblowers, or A13 on the $500M fund). Introduce zero new arguments unless they opened the door.",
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
          text: "Remind the judges what the vote comes down to: punishing criminal conduct and enforcing strict ex-post liability without handicapping U.S. innovation versus 30-day federal bottlenecks, easily stripped watermarks, and a $500M revenue cliff.",
          cards: ["N7", "N11"]
        },
        {
          start: 45,
          end: 135,
          label: "0:45–2:15 | Summarize Top Two Clashes",
          text: "Pick the two biggest clashes from earlier in the round, remind judges what Affirmative claimed, and repeat the exact Negative cards that beat them (e.g., N1 on watermarks, N2 on the $500M cliff, N3 on China). Introduce zero new arguments unless they opened the door.",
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

  cards: [
    // AFFIRMATIVE CARDS (A1-A13)
    {
      id: "A1",
      side: "aff",
      title: "AI Scams & Deepfakes Are Exploding",
      source: "FBI Internet Crime Complaint Center (IC3) & Federal Trade Commission (FTC)",
      quote: "The FBI’s IC3 logged 22,364 AI-related complaints with verified losses hitting ~$893 million in its first AI tracking baseline, while overall FTC-tracked fraud climbed past $15.9 billion—with nearly 30% originating on social media via deepfake ads and real-time voice cloning.",
      usage: "Use in 1AC hook to prove scammers and deepfakes are overwhelming everyday consumers who shouldn't have to guess what's real.",
      tags: ["scams", "deepfakes", "fraud", "fbi", "ftc", "voice cloning", "consumers", "social media", "hook"]
    },
    {
      id: "A2",
      side: "aff",
      title: "Hospital Cyberattacks Cannot Be Undone",
      source: "American Hospital Association (AHA) & Federal Register",
      quote: "Hospitals and health systems remain prime targets for ransomware gangs using AI to automate spear-phishing and exploit networks faster than defenders—paralyzing care, forcing ambulance diversions, and canceling surgeries.",
      usage: "Use to prove you cannot undo a hospital hack or ruined life—pre-emptive 30-day safety testing is essential.",
      tags: ["hospital", "cyberattack", "ransomware", "healthcare", "pre-emptive", "undo", "prevention"]
    },
    {
      id: "A3",
      side: "aff",
      title: "Bio/Chem & Cyber Risks Require 30-Day Pre-Release Testing",
      source: "RAND Corporation & U.S. Federal AI Policy (SB 1047 / June 2026 Framework)",
      quote: "Frontier AI evaluations highlight growing dual-use uplift for Chemical, Biological, Radiological, and Nuclear (CBRN) threats and automated cyberattacks. Even federal policy has turned toward a 30-day pre-deployment safety review—proving 30-day testing is realistic and necessary.",
      usage: "Use to justify the 30-day overseen safety testing period for cyberattacks and biological/chemical weapons before public release.",
      tags: ["30-day", "testing", "bio", "biological", "chemical", "cbrn", "weapons", "cyberattack", "pre-release", "nist"]
    },
    {
      id: "A4",
      side: "aff",
      title: "3-Day (72-Hour) Federal Incident Reporting Already Works",
      source: "Cyber Incident Reporting for Critical Infrastructure Act (CIRCIA) / Federal Register",
      quote: "Under CIRCIA, critical infrastructure is already legally required to report serious cyber incidents to the federal government within 72 hours (3 days) and ransom payments within 24 hours, giving defenders rapid national threat intelligence.",
      usage: "Use to prove a 3-day AI incident reporting requirement is standard federal practice, not extreme.",
      tags: ["3-day", "72-hour", "incident", "reporting", "circia", "federal", "cisa"]
    },
    {
      id: "A5",
      side: "aff",
      title: "OpenAI Whistleblowers Silenced by Restrictive NDAs",
      source: "‘A Right to Warn’ Open Letter (June 2024) & SEC Whistleblower Complaint / Sen. Chuck Grassley (July 2024)",
      quote: "Current and former OpenAI and Google DeepMind staff warned that labs hide safety risks behind restrictive NDAs—forcing employees to get company permission before speaking to federal regulators and waiving whistleblower rights.",
      usage: "Use to prove why FTC-enforced whistleblower retaliation protections are urgently needed.",
      tags: ["whistleblower", "nda", "retaliation", "openai", "right to warn", "sec", "ftc", "misconduct", "gag"]
    },
    {
      id: "A6",
      side: "aff",
      title: "OpenAI Whistleblower Suchir Balaji’s Death & Lawsuit",
      source: "New York Times (Oct 2024), The Guardian, & San Francisco Superior Court Wrongful Death Suit (Sept 2025)",
      quote: "26-year-old OpenAI researcher Suchir Balaji blew the whistle in October 2024, warning OpenAI's practices caused more societal harm than benefit. On November 26, 2024, he was found dead; though ruled a suicide, his parents filed a September 2025 wrongful death lawsuit alleging obstruction and concealed evidence.",
      usage: "Use to underscore the extreme stakes whistleblowers face and why federal FTC protection against retaliation is non-negotiable.",
      tags: ["suchir", "balaji", "whistleblower", "openai", "dead", "disappeared", "retaliation", "lawsuit"]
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
      tags: ["watermark", "watermarks", "eu", "china", "deepfake", "consumers", "real", "synthetic"]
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

    // NEGATIVE / AGAINST CARDS (N1-N11)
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
      title: "30-Day Pre-Release Delays Hand the Lead to China & Open Source",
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
    }
  ],

  playbooks: [
    // AFFIRMATIVE PLAYBOOKS
    {
      id: "aff-pb-500m-funding",
      forSide: "aff",
      opponentClaim: "Where does $500 million come from? / It wastes taxpayer money or hurts company profits",
      keywords: ["500", "500m", "million", "where", "money", "fund", "funding", "taxpayer", "profit", "revenue", "gross", "percentage", "pay"],
      counterArgument: "Taxpayers pay $0—the $500M startup loan is repaid proportionally by $500M+ AI giants. Just 5 U.S. giants (Amazon $716.9B, Alphabet $402.8B, Microsoft $331.8B, NVIDIA $215.9B, Meta $201.0B) pull in $1.87 TRILLION in annual revenue and $404B+ in net profit. $500M is just 0.027% of their combined revenue (or 0.12% of 4 firms' profit): Amazon pays ~$192M (0.25% of profit), Alphabet ~$108M (0.08%), Microsoft ~$89M (0.07%), NVIDIA ~$58M, Meta ~$54M (0.09%)—and a $1B firm would pay just ~$268,000. It is a microscopic rounding error.",
      recommendedCards: ["A13"],
      crossExQuestion: "Since $500M is just 0.027% of the top 5 AI companies' $1.87 trillion annual revenue—less than a tenth of 1% of Microsoft's or Google's profit—how is that a burden?"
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
      id: "aff-pb-30day",
      forSide: "aff",
      opponentClaim: "30-day pre-release testing slows us down / China will beat us",
      keywords: ["30-day", "30 day", "delay", "slow", "china", "foreign", "race", "test", "testing"],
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

    // NEGATIVE PLAYBOOKS (Plan Holes + Scholarly Affirmative Frameworks)
    {
      id: "neg-pb-watermarks",
      forSide: "neg",
      opponentClaim: "Watermarks / deepfakes / epistemic trust — consumers shouldn't guess what's real",
      keywords: ["watermark", "watermarks", "guess", "real", "deepfake", "deepfakes", "scammer", "scammers", "epistemic", "trust", "synthetic"],
      counterArgument: "Watermarks are 'symbolic compliance'—technical research proves they are easily stripped by cropping, re-encoding, or using open-source weights (Card N1). Scammers strip them in seconds while only honest companies comply. Punish fraud conduct directly (Card N7).",
      recommendedCards: ["N1", "N7"],
      crossExQuestion: "What stops a scammer from cropping an image or using an open-source model to strip a watermark in 5 seconds?"
    },
    {
      id: "neg-pb-500m",
      forSide: "neg",
      opponentClaim: "$500M+ threshold / percentage loan / startup exemption protects innovation",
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
      counterArgument: "A 30-day federal waiting period only delays U.S. companies while foreign rivals in China and open-source developers ship weekly with zero delay (Card N3). Plus, NIST's framework was built to be voluntary because static tests can't keep up (Card N5).",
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
      opponentClaim: "Scholarly: 'FDA for AI' analogy / pre-market approval like drugs, planes, or cars",
      keywords: ["fda", "faa", "car", "cars", "crash test", "drug", "drugs", "medicine", "premarket", "pre-market", "analogy", "tutt"],
      counterArgument: "Legal scholars show the 'FDA for AI' analogy fails technically (Card N9): drugs are static molecules reviewed in small batches, whereas AI models update continuously and undergo post-market drift—making pre-market stamps obsolete overnight.",
      recommendedCards: ["N9", "N5"],
      crossExQuestion: "Drugs stay chemically identical after FDA approval—how does pre-market testing work when AI software updates every week?"
    },
    {
      id: "neg-pb-market",
      forSide: "neg",
      opponentClaim: "Scholarly: Market Failure, Information Asymmetry, or Negative Externalities",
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
    }
  ],

  crossEx: {
    aff: [
      { q: "Since $500M is just 0.027% of the top 5 AI companies' $1.87 trillion revenue—less than 0.1% of Google's or Microsoft's profit—how is that a burden?", card: "A13" },
      { q: "Once an AI-accelerated ransomware attack shuts down a hospital, how does punishing them afterward undo that harm?", card: "A2" },
      { q: "If existing laws protected whistleblowers, why did OpenAI and DeepMind staff have to issue a 'Right to Warn' letter over gag NDAs?", card: "A5" }
    ],
    neg: [
      { q: "What stops a scammer from cropping an image or using an open-source model to strip your watermark in five seconds?", card: "N1" },
      { q: "While U.S. companies sit in a 30-day testing queue, what stops foreign rivals in China from shipping models with zero wait?", card: "N3" },
      { q: "If a company hits $499 million in revenue, doesn't your $500M cliff penalize them for growing?", card: "N2" }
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
    aff: "“You can’t undo a hospital hack, a ruined life, or a silenced whistleblower. Our plan is targeted to $500M+ giants, costs just 0.027% of big-tech revenue, protects startups, and puts common-sense seatbelts on AI before release. Vote Affirmative.”",
    neg: "“You don’t stop scammers with watermarks they can strip in five seconds, and you don’t win the global AI race by freezing U.S. companies for 30 days. Punish criminal conduct and enforce strict liability—vote Negative.”"
  }
};
