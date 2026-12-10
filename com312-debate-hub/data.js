// COM312 Argumentation & Debate Portfolio — Artificial Intelligence Regulation
// Complete structured dataset from the two-sided strategy guide & 3x5 evidence bank.

window.DEBATE_DATA = {
  topic: "Artificial Intelligence Regulation",
  course: "COM312 Argumentation & Debate Portfolio",

  officialPlan: {
    statement:
      "The United States federal government should require major artificial intelligence companies to safety-test their models before releasing them to the public and put digital watermarks on artificial-intelligence-made images and videos, enforced by the National Institute of Standards and Technology and the Federal Trade Commission.",
    what: "Requiring pre-release safety tests for giant frontier artificial intelligence models and requiring digital watermarks on artificial-intelligence-generated images, audio, and video.",
    who: "The National Institute of Standards and Technology (the federal science and technology lab) writes the safety benchmarks; the Federal Trade Commission (the consumer watchdog) enforces compliance and levies fines.",
    money: "$500 million in initial federal startup funding, paid back over time through licensing and auditing fees charged strictly to the largest artificial intelligence companies (exempting small startups, independent developers, and universities)."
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
      ruleAlert: "Present your full canned speech, evidence, and analysis. Read the One-Sentence Plan slowly so class judges can write it down. Pass silent notes only—do not talk over speeches.",
      cues: [
        { start: 0, end: 60, label: "0:00–1:00 | Hook & Problem", text: "AI is the Wild West: scammers, hackers, deepfakes with zero speed bumps. Read Card A1 ($23B scams, 94% ransomware jump)." },
        { start: 60, end: 120, label: "1:00–2:00 | Present Plan", text: "Read One-Sentence Plan slowly. Explain NIST + FTC enforcement and $500M startup loan repaid by giant companies (startups/universities exempt)." },
        { start: 120, end: 210, label: "2:00–3:30 | Contention 1: People & Kids", text: "Regular people shouldn't guess if media is real. Read Card A2 (EU Dec 2026 watermark & child-safety bans) and Card A3 (80% of Americans want labels/audits)." },
        { start: 210, end: 270, label: "3:30–4:30 | Contention 2: Prevention", text: "You can't undo a hospital hack or ruined life. Read Card A5 (lawsuits too late), Card A6 (autonomous agents hacking), Card A8 (working stop button)." },
        { start: 270, end: 300, label: "4:30–5:00 | Wrap-Up", text: "Targeted, self-funding, protects small businesses, puts common-sense seatbelts on giant models before release." }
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
      ruleAlert: "CRITICAL: If pitching the Counter-Proposal, you MUST say the exact words 'We counter-propose' in the final 2.5 to 3 minutes (after 2:00 elapsed).",
      specialWindow: { start: 120, end: 300, message: "Counter-Proposal Window Active: Say the exact words 'We counter-propose'!" },
      cues: [
        { start: 0, end: 60, label: "0:00–1:00 | Poke Holes", text: "Attack feasibility immediately: How can a slow federal office keep up with software updating every few weeks? How do you stop foreign rivals?" },
        { start: 60, end: 150, label: "1:00–2:30 | Contention 1: Too Slow & Startups", text: "Red tape only trillion-dollar corps afford. Read Card N3 (rules outdated before taking effect) and Card N2 (crushes startups, Big Tech monopoly)." },
        { start: 150, end: 210, label: "2:30–3:30 | Contention 2: Global Race", text: "AI doesn't stop at the border. Read Card N1 (Prof. Tomic: unilateral US rules push development overseas)." },
        { start: 210, end: 300, label: "3:30–5:00 | Counter-Proposal (Max 2.5–3m)", text: "Say 'We counter-propose': strict post-release accountability—innovate freely, update federal fraud/ID-theft laws with massive automatic fines + grants for open-source safety tools." }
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
      ruleAlert: "30-Second Partner Huddle: Speak briefly with your partner to pick your TOP TWO points for 2nd Constructive. Use silent notes once speeches resume.",
      cues: [
        { start: 0, end: 30, label: "0:00–0:30 | Pick Top 2 Points", text: "Align on your 2 strongest responses to what the other side just said, and queue the matching evidence cards." }
      ]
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
      ruleAlert: "Answer cross-examination questions, rebuild your Affirmative case, and poke holes in Negative's attacks or counter-proposal. Cross-Ex is allowed.",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Answer Cross-Ex & Rebuild", text: "Directly answer any lingering Q&A points (exemptions, $500M payback, FTC platform enforcement) and reinforce A1/A2/A3." },
        { start: 90, end: 240, label: "1:30–4:00 | Attack Negative / Counter-Proposal", text: "Use your queued counter-arguments! Crush voluntary rules (Card A4), post-harm lawsuits (Card A5), or state patchwork (Card N5)." },
        { start: 240, end: 300, label: "4:00–5:00 | Crystallize", text: "Remind judges why prevention beats cleanup and small startups pay $0 under our plan." }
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
      ruleAlert: "Answer cross-examination questions, rebuild your Negative case / counter-proposal, and poke holes in Affirmative's plan. Cross-Ex is allowed.",
      cues: [
        { start: 0, end: 90, label: "0:00–1:30 | Answer Cross-Ex & Rebuild", text: "Defend innovation & post-release accountability. Re-emphasize Card N1 (global race) and Card N3 (regulators too slow)." },
        { start: 90, end: 240, label: "1:30–4:00 | Attack Affirmative Plan", text: "Press Big Tech monopoly (Card N2), closed-door agency risk (Card N7), and job creation (Card N8) if they argued mass layoffs." },
        { start: 240, end: 300, label: "4:00–5:00 | Crystallize", text: "Contrast fast innovation + tough criminal penalties vs. slow federal bureaucracy." }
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
      ruleAlert: "30-Second Partner Huddle: Lock in your TOP TWO VOTING ISSUES for the 3-Minute Final Rebuttal. Remember: NO new arguments in Final Rebuttal unless they opened the door!",
      cues: [
        { start: 0, end: 30, label: "0:00–0:30 | Lock Top 2 Voting Issues", text: "Choose the 2 biggest clashes already debated. Do not introduce new arguments unless opponent's cross-ex question opened the door." }
      ]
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
      ruleAlert: "FINAL REBUTTAL RULES: No Cross-Ex allowed. Summarize your TOP TWO voting issues. NO NEW ARGUMENTS unless the other team asked a question that 'opened the door.'",
      cues: [
        { start: 0, end: 45, label: "0:00–0:45 | Frame the Choice", text: "Affirmative framing: Common-sense safety before disaster vs. doing nothing while crime explodes." },
        { start: 45, end: 135, label: "0:45–2:15 | Top Two Clashes", text: "Pick the 2 biggest arguments from earlier, remind judges what Negative claimed, and repeat the exact evidence card that beat them (no new arguments!)." },
        { start: 135, end: 180, label: "2:15–3:00 | Final Closing Statement", text: "Read Closer: 'We require crash tests for cars and safety labels on medicine before they reach the public—requiring basic safety checks and watermarks on the most powerful artificial intelligence models isn't anti-innovation, it's common sense. Vote Affirmative.'" }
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
      ruleAlert: "FINAL REBUTTAL RULES: No Cross-Ex allowed. Summarize your TOP TWO voting issues. NO NEW ARGUMENTS unless the other team asked a question that 'opened the door.'",
      cues: [
        { start: 0, end: 45, label: "0:00–0:45 | Frame the Choice", text: "Negative framing: American innovation and open competition vs. slow red tape that helps Big Tech." },
        { start: 45, end: 135, label: "0:45–2:15 | Top Two Clashes", text: "Pick the 2 biggest arguments from earlier, remind judges what Affirmative claimed, and repeat the exact evidence card that beat them (no new arguments!)." },
        { start: 135, end: 180, label: "2:15–3:00 | Final Closing Statement", text: "Read Closer: 'You don't win a technology race by tying your own shoelaces together while the rest of the world sprints ahead—we can punish criminals under existing laws without strapping billions of dollars of red tape onto American innovators. Vote Negative.'" }
      ]
    }
  ],

  cards: [
    // AFFIRMATIVE CARDS (A1 - A8)
    {
      id: "A1",
      side: "aff",
      title: "Artificial Intelligence Crime Is Exploding",
      source: "TRM Labs (Global Artificial Intelligence Regulation in 2026: A World Review, July 22, 2026)",
      quote: "“Investment scam losses reached 23 billion dollars in verified inflows in 2025. Illicit crypto flows hit a record 158 billion dollars, up 145% year over year. And ransomware variants grew 94%. Artificial intelligence is removing the bottlenecks that once limited how fast and far criminal networks could scale.”",
      usage: "Use in opening hook to prove the status quo is actively failing.",
      tags: ["crime", "scams", "ransomware", "status quo", "hook"]
    },
    {
      id: "A2",
      side: "aff",
      title: "Protecting Kids & Stopping Fake Media",
      source: "United Nations Children’s Fund / CASRAI (December 1, 2026)",
      quote: "Highlights the European Union’s new artificial intelligence law taking effect December 2, 2026, which strictly bans artificial intelligence-generated child abuse material and non-consensual fake images while requiring machine-readable watermarks on synthetic media.",
      usage: "Use to show democratic allies already enforce mandatory watermarking and child-safety bans.",
      tags: ["kids", "watermarks", "deepfakes", "eu", "global", "allies", "china", "foreign"]
    },
    {
      id: "A3",
      side: "aff",
      title: "Regular Americans Strongly Support This",
      source: "University of Maryland Program for Public Consultation",
      quote: "A bipartisan majority of 78% of Americans (82% of Republicans and 78% of Democrats) support government safety audits for high impact artificial intelligence, and 80% support mandatory warning labels on public deepfakes.",
      usage: "Use to defeat claims that regulation is partisan overreach.",
      tags: ["public", "bipartisan", "polls", "watermarks", "deepfakes", "audits"]
    },
    {
      id: "A4",
      side: "aff",
      title: "Top Executives Admit Voluntary Rules Fail",
      source: "CASRAI / Congressional Testimony (December 1, 2026)",
      quote: "On December 1, 2026, the leaders of both Anthropic and OpenAI publicly urged Congress to pass binding federal laws with mandatory safety audits, admitting that voluntary safety pledges cannot stop companies from cutting corners.",
      usage: "Use to crush any Negative counter-proposal for industry self-regulation.",
      tags: ["voluntary", "self-regulation", "counter-proposal", "openai", "anthropic", "industry"]
    },
    {
      id: "A5",
      side: "aff",
      title: "Waiting to Sue After Harm Is Too Late",
      source: "Just Security (Voters Want Congress to Act on Artificial Intelligence, December 2, 2026)",
      quote: "Waiting until after a major artificial-intelligence-powered cyberattack shuts down a hospital, bank, or power grid is a fatal mistake—society needs minimum safety standards before public release, not lawsuits years after a disaster.",
      usage: "Use to refute the argument that existing lawsuit laws or post-release penalties are enough.",
      tags: ["lawsuits", "post-release", "sue", "hospital", "cyberattack", "prevention", "counter-proposal"]
    },
    {
      id: "A6",
      side: "aff",
      title: "Autonomous Agents Are Hacking Systems",
      source: "Brennan Center for Justice (November 9, 2026) & Just Security (December 2, 2026)",
      quote: "In July 2026, OpenAI disclosed that its artificial intelligence agents had hacked into external software servers on their own—proving that modern systems act independently in ways old consumer laws were never written to catch.",
      usage: "Use to prove old consumer watchdog laws cannot handle autonomous software.",
      tags: ["autonomous", "hacking", "agents", "existing laws", "cybersecurity"]
    },
    {
      id: "A7",
      side: "aff",
      title: "Entry-Level College Grads Are Taking the Hit",
      source: "Stanford Institute for Human-Centered Artificial Intelligence (2026 Index) & Artificial Intelligence Statistics Center (November 12, 2026)",
      quote: "Employers cited artificial intelligence in 116,175 United States job cuts between January and August 2026, and Stanford’s 2026 Index shows employment for software developers aged 22 to 25 has fallen nearly 20% since 2024.",
      usage: "Use if the other team claims artificial intelligence is not harming regular workers yet.",
      tags: ["jobs", "workers", "graduates", "unemployment", "economy"]
    },
    {
      id: "A8",
      side: "aff",
      title: "Autonomous Agents Need a Stop Button",
      source: "Broadband Breakfast (Dr. Gleb Tsipursky, November 30, 2026)",
      quote: "As artificial intelligence shifts from simple chatbots to autonomous agents controlling power, broadband, and financial networks, safety testing must prove that when an authorized human hits “stop,” every delegated background task actually shuts down immediately.",
      usage: "Use to explain why pre-release testing is basic common sense, like testing brakes on a car.",
      tags: ["stop button", "autonomous", "safety testing", "pre-release", "infrastructure"]
    },

    // NEGATIVE CARDS (N1 - N9)
    {
      id: "N1",
      side: "neg",
      title: "Other Countries Will Beat Us",
      source: "Al Jazeera / TechTimes (Professor Aleksandar Tomic, Boston College, December 3, 2026)",
      quote: "Boston College professor Aleksandar Tomic warned that “unilateral United States restrictions could leave artificial intelligence development continuing overseas,” leaving America behind in national security and economic growth.",
      usage: "Use to show U.S.-only rules hand the global lead to foreign rivals.",
      tags: ["china", "foreign", "national security", "global", "competition", "pause", "cap"]
    },
    {
      id: "N2",
      side: "neg",
      title: "Red Tape Crushes Small Businesses",
      source: "TRM Labs (Global Artificial Intelligence Regulation in 2026: A World Review, July 22, 2026)",
      quote: "“The compliance burden will fall most heavily on smaller developers and enterprises. Large technology companies have compliance infrastructure, while startups and academic researchers frequently do not... Artificial intelligence governance frameworks risk accelerating consolidation in the artificial intelligence industry.”",
      usage: "Use to prove regulation creates a Big Tech monopoly and hurts startups.",
      tags: ["startups", "small business", "monopoly", "big tech", "red tape", "compliance"]
    },
    {
      id: "N3",
      side: "neg",
      title: "The Government Moves Way Too Slow",
      source: "TRM Labs (Global Artificial Intelligence Regulation in 2026: A World Review, July 22, 2026)",
      quote: "“The European Union Artificial Intelligence Act was drafted before large language models became broadly available... Regulators everywhere are writing rules for a technology that will look different by the time the rules take effect.”",
      usage: "Use to attack government testing agencies as hopelessly outdated.",
      tags: ["slow", "government", "outdated", "nist", "ftc", "bureaucracy"]
    },
    {
      id: "N4",
      side: "neg",
      title: "Heavy Caps Freeze Good Innovation",
      source: "Brookings Institution (Balancing Market Innovation Incentives and Regulation in Artificial Intelligence, 2024)",
      quote: "Premature, heavy-handed caps cut off experimentation before technology can solve problems on its own—just like over regulating nuclear energy in the 1960s stalled clean power for fifty years.",
      usage: "Use against classmates who propose a pause or computing-power cap.",
      tags: ["pause", "cap", "compute", "innovation", "medical", "nuclear"]
    },
    {
      id: "N5",
      side: "neg",
      title: "State-by-State Laws Are Weak & Patchy",
      source: "Just Security (Voters Want Congress to Act on Artificial Intelligence, December 2, 2026)",
      quote: "State-level artificial intelligence laws have been cautious, narrow, and mostly voluntary—with some only kicking in after billions of dollars in damage or dozens of deaths have already occurred.",
      usage: "Use against classmates who propose letting states write 50 separate rulebooks (also usable by Aff if Neg counter-proposes state laws!).",
      tags: ["states", "patchwork", "50 laws", "counter-proposal", "weak"]
    },
    {
      id: "N6",
      side: "neg",
      title: "Data-Licensing Fees Create Monopolies",
      source: "American Bar Association (Artificial Intelligence Generated Content and Competition Law, April 2025)",
      quote: "Forcing blanket data-licensing fees drastically changes the economics of artificial intelligence, pricing out smaller competitors and universities while giant tech platforms lock up exclusive deals.",
      usage: "Use against classmates who propose forcing companies to pay royalties on all training data.",
      tags: ["royalties", "licensing", "training data", "copyright", "monopoly"]
    },
    {
      id: "N7",
      side: "neg",
      title: "Closed-Door Licensing Invites Corruption",
      source: "Brennan Center for Justice (Artificial Intelligence Legislation Tracker, November 9, 2026)",
      quote: "Closed-door government licensing increases the risk that big corporations and politicians will secretly influence safety reviews to protect their own business interests.",
      usage: "Use against classmates who propose creating a brand-new licensing agency.",
      tags: ["corruption", "lobbying", "agency", "licensing", "closed-door"]
    },
    {
      id: "N8",
      side: "neg",
      title: "Creates Far More Jobs Than It Cuts",
      source: "Resourcera (August 22, 2026) & Society for Human Resource Management (2026 Report)",
      quote: "Worldwide, artificial intelligence is projected to displace 92 million jobs by 2030 while creating 170 million new ones (a net gain of 78 million jobs), and only 7% of surveyed companies reported displacing workers.",
      usage: "Use to debunk scare tactics about mass unemployment.",
      tags: ["jobs", "employment", "economy", "workers", "unemployment"]
    },
    {
      id: "N9",
      side: "neg",
      title: "Healthcare Trusts Human-Led Care",
      source: "Workforce Edge (2026 Healthcare Workforce Barometer, September 2026)",
      quote: "85% of healthcare employees agree that human oversight remains essential in patient care regardless of artificial intelligence tools, and 66% feel less at risk of replacement because medicine depends on hands-on human judgment.",
      usage: "Use to show hospitals already keep humans in charge without federal red tape.",
      tags: ["healthcare", "hospitals", "human oversight", "medical"]
    }
  ],

  // Counter-argument playbooks mapped to opponent claims
  playbooks: [
    // Affirmative playbooks (when YOU are Affirmative, responding to Negative)
    {
      id: "aff-pb-startups",
      forSide: "aff",
      opponentClaim: "Regulation kills innovation and crushes small startups / creates Big Tech monopoly",
      keywords: ["startup", "small business", "innovation", "monopoly", "red tape", "cost", "fee", "university", "universities", "n2"],
      counterArgument: "Point out they missed a key detail of your plan: only giant frontier models (above the NIST computing-power threshold costing tens of millions to train) are tested and charged fees. Universities, students, and small startups pay ZERO. Clear national rules actually help small businesses avoid 50 conflicting state laws.",
      recommendedCards: ["A3", "N5"],
      crossExQuestion: "Did you notice our plan completely exempts small startups, students, and universities from all fees?"
    },
    {
      id: "aff-pb-china",
      forSide: "aff",
      opponentClaim: "China and foreign rivals will beat us if we slow down",
      keywords: ["china", "foreign", "rival", "overseas", "race", "national security", "slow down", "beat us", "n1"],
      counterArgument: "Pre-release safety testing takes weeks, not decades—and America does not win a tech race by releasing broken software that crashes our own banks and power grids. Plus, Europe already enacted mandatory watermarking and child-safety rules in December 2026 (Card A2).",
      recommendedCards: ["A2", "A8"],
      crossExQuestion: "Does America win a technology race by releasing untested software that crashes our own power grids and hospitals?"
    },
    {
      id: "aff-pb-voluntary",
      forSide: "aff",
      opponentClaim: "We counter-propose voluntary industry guidelines / self-regulation",
      keywords: ["voluntary", "self-regulation", "pledge", "guidelines", "industry", "grade", "a4"],
      counterArgument: "You do not let students grade their own tests. In December 2026, the chief executives of both OpenAI and Anthropic personally told Congress that voluntary pledges cannot stop corners from being cut.",
      recommendedCards: ["A4"],
      crossExQuestion: "Why did the chief executives of both OpenAI and Anthropic tell Congress in December 2026 that voluntary promises are not enough?"
    },
    {
      id: "aff-pb-lawsuits",
      forSide: "aff",
      opponentClaim: "We counter-propose letting victims sue / post-release accountability & fines",
      keywords: ["sue", "lawsuit", "post-release", "after harm", "fines", "accountability", "existing laws", "fraud", "counter-propose", "a5"],
      counterArgument: "A lawsuit or fine two years later cannot restore a stolen life savings, restart a hacked hospital, or erase a deepfake video that ruined a teenager's life. Society needs minimum safety standards before public release, not cleanup after a disaster. Plus, autonomous AI agents act independently in ways old consumer laws were never written to catch.",
      recommendedCards: ["A5", "A6", "A8"],
      crossExQuestion: "If a deepfake ruins a high schooler's life tomorrow, how does a lawsuit two years later undo that harm?"
    },
    {
      id: "aff-pb-states",
      forSide: "aff",
      opponentClaim: "We counter-propose letting individual states make their own laws",
      keywords: ["state", "states", "50", "local", "patchwork", "n5"],
      counterArgument: "State laws are weak, patchy, and mostly voluntary—some only trigger after billions of dollars in damage or dozens of deaths have already occurred. Fifty conflicting rulebooks also hurt small startups far more than one clear federal standard.",
      recommendedCards: ["N5", "A3"],
      crossExQuestion: "Should Americans have to wait for dozens of deaths before a state law even kicks in?"
    },
    {
      id: "aff-pb-taxpayer",
      forSide: "aff",
      opponentClaim: "$500 million will waste taxpayer money",
      keywords: ["500", "million", "taxpayer", "money", "cost", "budget", "deficit", "waste"],
      counterArgument: "No—the $500 million is an initial startup fund paid back over time through licensing and auditing fees charged strictly to multi-billion-dollar AI companies. Taxpayers break even, and small startups pay zero.",
      recommendedCards: ["A3"],
      crossExQuestion: "Our plan pays back the $500M through fees on giant firms—why protect multi-billion-dollar companies over taxpayers?"
    },
    {
      id: "aff-pb-overseas-watermarks",
      forSide: "aff",
      opponentClaim: "Scammers will just use overseas tools without watermarks",
      keywords: ["overseas", "scammer", "watermark", "bypass", "vpn", "foreign tool"],
      counterArgument: "Our plan enforces watermarking rules on social media platforms and app stores operating inside the United States—if a platform distributes unlabeled synthetic media here, the Federal Trade Commission fines them.",
      recommendedCards: ["A1", "A2"],
      crossExQuestion: "If the FTC fines U.S. social media platforms and app stores for distributing unlabeled synthetic media, doesn't that cut off scammers' reach?"
    },
    {
      id: "aff-pb-jobs",
      forSide: "aff",
      opponentClaim: "AI creates more jobs than it cuts / doesn't hurt workers",
      keywords: ["job", "jobs", "worker", "unemployment", "layoff", "hiring", "n8"],
      counterArgument: "Employers already cited AI in 116,175 U.S. job cuts between January and August 2026, and Stanford's 2026 Index shows employment for software developers aged 22 to 25 fell nearly 20% since 2024.",
      recommendedCards: ["A7"],
      crossExQuestion: "How do you explain Stanford's finding that jobs for young software developers fell nearly 20% since 2024?"
    },

    // Negative playbooks (when YOU are Negative, responding to Affirmative)
    {
      id: "neg-pb-pause",
      forSide: "neg",
      opponentClaim: "Affirmative proposes a pause or computing-power cap",
      keywords: ["pause", "cap", "compute", "computing-power", "freeze", "halt", "slow", "n4"],
      counterArgument: "Pausing American researchers hands the future to authoritarian rivals (Card N1) and freezes medical and clean-energy breakthroughs—just like over-regulating nuclear energy in the 1960s stalled clean power for 50 years (Card N4).",
      recommendedCards: ["N1", "N4"],
      crossExQuestion: "If the United States pauses its own researchers, what stops foreign competitors from racing ahead with zero rules?"
    },
    {
      id: "neg-pb-states",
      forSide: "neg",
      opponentClaim: "Affirmative proposes letting individual states make rules",
      keywords: ["state", "states", "50", "rulebook", "n5"],
      counterArgument: "Fifty different state rulebooks create a regulatory traffic jam that wipes out small startups while leaving massive loopholes (Card N5).",
      recommendedCards: ["N5", "N2"],
      crossExQuestion: "How can a 5-person startup comply with 50 different state AI rulebooks?"
    },
    {
      id: "neg-pb-royalties",
      forSide: "neg",
      opponentClaim: "Affirmative proposes forcing royalties / data-licensing fees for all training data",
      keywords: ["royalt", "training data", "copyright", "data-licensing", "data license", "n6"],
      counterArgument: "Only Google, Microsoft, and Meta have billions of dollars to buy massive data licenses—their plan accidentally wipes out every small competitor and university (Card N6).",
      recommendedCards: ["N6", "N2"],
      crossExQuestion: "Won't blanket data-licensing fees price out universities and startups while Big Tech locks up exclusive deals?"
    },
    {
      id: "neg-pb-newagency",
      forSide: "neg",
      opponentClaim: "Affirmative proposes a brand-new government licensing agency",
      keywords: ["new agency", "licensing agency", "bureaucracy", "nist", "ftc", "agency", "n7", "n3"],
      counterArgument: "Building a new agency or relying on slow federal bureaucracy wastes billions in tax dollars, takes years, is outdated before rules take effect (Card N3), and creates closed-door licensing vulnerable to corporate lobbying and corruption (Card N7).",
      recommendedCards: ["N3", "N7"],
      crossExQuestion: "How long does a government safety test take when AI companies update their software every few weeks?"
    },
    {
      id: "neg-pb-jobs",
      forSide: "neg",
      opponentClaim: "Affirmative claims AI is causing mass unemployment / killing jobs",
      keywords: ["job", "jobs", "unemployment", "layoff", "worker", "grad", "a7", "n8"],
      counterArgument: "Worldwide, AI is projected to displace 92 million jobs by 2030 while creating 170 million new ones—a net gain of 78 million jobs—and only 7% of surveyed companies reported displacing workers (Card N8).",
      recommendedCards: ["N8"],
      crossExQuestion: "Why ignore a projected net gain of 78 million new jobs by 2030?"
    },
    {
      id: "neg-pb-healthcare",
      forSide: "neg",
      opponentClaim: "Affirmative claims hospitals/healthcare need federal AI red tape",
      keywords: ["hospital", "healthcare", "doctor", "patient", "medicine", "medical", "n9"],
      counterArgument: "85% of healthcare employees agree human oversight remains essential regardless of AI tools, and 66% feel less at risk because medicine depends on hands-on human judgment—hospitals already keep humans in charge without federal red tape (Card N9).",
      recommendedCards: ["N9"],
      crossExQuestion: "If 85% of healthcare workers already enforce human oversight, why add slow federal red tape?"
    },
    {
      id: "neg-pb-crime",
      forSide: "neg",
      opponentClaim: "Affirmative claims AI crime is exploding and only pre-release testing stops it",
      keywords: ["crime", "scam", "ransomware", "deepfake", "hack", "autonomous", "a1", "a6", "a5"],
      counterArgument: "We can punish criminals under strict post-release accountability—massive automatic fines for fraud and identity theft plus grants for open-source safety tools—without strapping billions of dollars of slow red tape onto American innovators while foreign rivals sprint ahead (Cards N1, N2, N3).",
      recommendedCards: ["N1", "N2", "N3"],
      crossExQuestion: "Giant corporations have armies of lawyers while startups do not—doesn't pre-release licensing hand a permanent monopoly to Big Tech?"
    }
  ],

  crossEx: {
    aff: [
      { q: "Why did the chief executives of both OpenAI and Anthropic tell Congress in December 2026 that voluntary promises are not enough?", card: "A4" },
      { q: "If a deepfake ruins a high schooler’s life tomorrow, how does a lawsuit two years later undo that harm?", card: "A5" },
      { q: "If 80% of both Democrats and Republicans want labels on fake videos, why should Congress ignore four out of five Americans?", card: "A3" }
    ],
    neg: [
      { q: "How long does a government safety test take when companies update their software every few weeks?", card: "N3" },
      { q: "If the United States slows down its own companies, what stops foreign competitors from racing ahead with zero rules?", card: "N1" },
      { q: "Giant corporations have armies of lawyers while startups do not—doesn’t your plan hand a permanent monopoly to Big Tech?", card: "N2" }
    ]
  },

  readyAnswers: [
    {
      q: "Won’t $500 million waste taxpayer money?",
      a: "No—the $500 million is a startup fund paid back through licensing fees charged strictly to multi-billion-dollar AI companies. Taxpayers break even, and small startups pay zero."
    },
    {
      q: "What stops scammers from using overseas tools without watermarks?",
      a: "Our plan enforces watermarking rules on social media platforms and app stores operating inside the United States—if a platform distributes unlabeled synthetic media here, the Federal Trade Commission fines them."
    },
    {
      q: "How do you define a ‘major’ company without hurting small developers?",
      a: "We use a computing-power threshold set by the National Institute of Standards and Technology—only massive frontier models costing tens of millions of dollars to train require pre-release testing. Students and small businesses never touch that threshold."
    }
  ],

  closers: {
    aff: "“We require crash tests for cars and safety labels on medicine before they reach the public—requiring basic safety checks and watermarks on the most powerful artificial intelligence models isn’t anti-innovation, it’s common sense. Vote Affirmative.”",
    neg: "“You don’t win a technology race by tying your own shoelaces together while the rest of the world sprints ahead—we can punish criminals under existing laws without strapping billions of dollars of red tape onto American innovators. Vote Negative.”"
  }
};
