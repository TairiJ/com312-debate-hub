# COM312 Debate Command — AI Regulation

An interactive, zero-build static web app for **COM312 Argumentation & Debate** ("Artificial Intelligence Regulation"), ready to host directly on **GitHub Pages** for you and your debate partner.

## Features
- **FOR (Affirmative) / AGAINST (Negative) Toggle**: Adapts your speech blueprints, counter-argument playbooks, Cross-Ex questions, and 3×5 evidence deck.
- **Round Timers & Live Guideline Guardrails**:
  - Presets for `1AC` (5m), `1NC` (5m), `Huddle 1` (30s), `2AC` (5m), `2NC` (5m), `Huddle 2` (30s), `Aff Rebuttal` (3m), and `Neg Rebuttal` (3m).
  - Minute-by-minute live pacing cues from your strategy guide.
  - Automatic reminders for **Cross-Ex rules**, **Final Rebuttal ("No new arguments unless opponent opened the door")**, and the **1NC "We counter-propose" window**.
- **Opponent Claim Logger & Counter-Argument Matcher**: Type or quick-pick what the other team argued to instantly surface matching rebuttals, Cross-Ex trap questions, and exact 3×5 evidence cards.
- **Top 2 Voting Issues Queue & Silent Partner Notes**: Pin your top 2 points during the 30-second huddle and pass silent written notes without distracting class judges.
- **Live Partner Sync**: Connect two laptops on GitHub Pages with a 4-character Room Code (PeerJS WebRTC), or use the 1-click Copy/Paste Session Snapshot fallback.
- **Master 3×5 Evidence Bank (Cards A1–A8 & N1–N9)**: Searchable, filterable, with a large **Focus View** for reading aloud at the podium and **Mark Used** tracking.

## Host on GitHub Pages
1. Create a new repository on GitHub (e.g. `com312-debate`).
2. Upload `index.html`, `styles.css`, `app.js`, and `data.js` to the root of the repository (or push via Git).
3. Go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Open your `https://<username>.github.io/com312-debate/` URL on both your laptop and your partner's laptop!
