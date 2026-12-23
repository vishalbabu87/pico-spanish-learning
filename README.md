# Pico Spanish Learning

Create a polished, interactive, mobile-first frontend prototype called “Pico — Spanish Learning App”. This is a visual/interaction prototype only. The production app is a native Android Kotlin + Jetpack Compose application; do not present this React prototype as the native app.

IMPORTANT ABOUT SOURCE REFERENCES
The user has supplied original files in the conversation, which I inspected:
- audiobook_reader_blended.html (19.3 KB) — authoritative bilingual Book Reader.
- pico_library_fabuly.html (18.6 KB) — authoritative Books Library.
- fabuly_mockup.html (10.4 KB) — supplementary warm editorial library layout.
- Gemini_Generated_Image (15).webp (111 KB) — island learning-map inspiration.
- pico_welcome_v5.json (18.5 KB) — original Pico welcome Lottie, 360×540, 30 fps, 90 frames (3 sec), 14 vector layers.
- PICO_MASTER_ARCHITECTURE_BLUEPRINT_v1.0.md — authoritative app behaviour/architecture.
Asset upload is not available in this step, so do not claim that you embedded those file bytes. Use the exact extracted style details below and create a clearly identified asset slot for the original Lottie file. Do not redraw the mascot or invent a replacement.

PRODUCT DESIGN SYSTEM
Core dark app:
- Canvas #12141A; primary surface #1A1D26; raised surface #252936; border #33384A.
- Text primary #F8FAFC; secondary #94A3B8; disabled #475569.
- Brand teal #14B8A6; bevel teal #0F766E; on-teal #042F2E.
- Amber #F59E0B; amber bevel #B45309; success #22C55E; error #EF4444; audio purple #8B5CF6.
- Font: Nunito for friendly headings/display, Inter for controls/body.
Books home has its own warm espresso/brown and peach/cream aesthetic. Its inspected CSS tokens: bg #18120d, bar #221a13, card #261d15, text #f7efe6, peach #ffbe85, blue badge #4f6ef7, borders rgba(255,224,194,.12). Use Lora serif for editorial titles.
Book reader has its own exact gradient/glass visual system extracted from HTML:
--bg-top #1a1b2e; --bg-mid #23203d; --bg-bot #12262a;
--glass rgba(255,255,255,.08); --glass-strong rgba(255,255,255,.14);
--glass-border rgba(255,255,255,.16);
--text-active #fff; --text-dim rgba(255,255,255,.36);
--text-en rgba(255,255,255,.72); --text-en-dim rgba(255,255,255,.24);
--accent #17d2a4; --accent-glow rgba(23,210,164,.38);
--word-pill rgba(255,232,115,.94); --word-pill-text #161822;
--en-pill rgba(23,210,164,.24).
Book reader typography: Spanish Lora 21px, line-height 1.55, weight 500, letter-spacing -.01em. English Inter 16px. Header: compact top bar with back, title/chapter, bookmark and Aa. Thin 2px progress bar. Continuous bilingual content. Floating bottom glass dock with progress row, current time/duration, speed, mic/voice action, rewind 10, large teal play/pause, forward 10, EN toggle. Word popup is a floating small glass card at the tapped word, with word, meaning/part of speech, pronunciation icon and close. It must be anchored ABOVE tapped word, and reposition below only if above-space is insufficient; clamp within viewport and above the player dock. Tapping another word moves the same popup.
Do not flatten these separate warm library and purple-gradient reader identities into the core teal palette.

DEVICE TARGET
Mobile first, 393×852 reference viewport, responsive 360–430 widths, proper safe areas, minimum touch targets 48px, no content covered by bottom bar, no horizontal overflow, keyboard awareness.

GLOBAL NAV
Bottom tabs: Learn, Books, Passages, Talk, Describe. Profile/avatar opens Settings. All main navigation and back behaviour should work.

LEARNING MAP (default screen)
- Create a gorgeous premium 2.5D island/archipelago map. The map reference image was described as floating islands/nodes with a clear route. Do not show ordinary flat circles on a flat line.
- Each learning node is an island. Its circular progress ring is divided into discrete lesson segments separated by visible dark gaps. Completed segments glow teal; uncompleted segments grey. Exactly one current island is elevated with bevel, 3D platform, rim lighting and soft cast shadow. Other nodes should be flatter and subdued; future/locked nodes grey, muted and behind current island.
- Keep XP, streak and daily goal compact and clean in the header.
- Unit header: Unit 01, A1, “Order at a café”, 41 lessons.
- Exact Unit 1 node data: Node 01 = 5 lessons; Node 02 = 4; Node 03 = 4; Node 05 = 10; Node 06 = 14; Node 07 = 4. Six populated nodes, summing 41 lessons. Node 04 has no assigned lessons in current source; DO NOT invent it.
- Show a clear locked “Next unit” marker at the route end: Unit 02 “Greet people and say goodbye”.
- Node tap opens node detail with actual count, progress and states; lesson tap opens a sample lesson flow. Show “demo progress” since this is not connected to learner database.
- Include a meaningful lesson finish state that updates the relevant segment and unit completion count. Future nodes remain locked until prerequisite nodes complete.
- Avoid excessive background ornaments that make the map confusing.

BOOKS HOME
- Recreate the design hierarchy from the inspected warm editorial HTML. One prominent Featured Today book at the top with cover/title/author/CEFR/time/summary and Read/Play controls.
- Immediately underneath: Spotify-like “Continue” horizontal cards with book cover, title, author, chapter/progress and progress strip.
- Below: multiple horizontal genre shelves, each with poster-style book covers, not a vertical grid. Partial next cover should signal horizontal scroll.
- Add search/library entry but keep it secondary.
- Use credible labelled sample titles, no claim that the prototype catalogue is complete or licensed.

BOOK OVERVIEW
- Book cover, title, author, CEFR, time estimate, bilingual label.
- Favourite toggle.
- Progress and last read chapter/page position.
- Story summary.
- Prominent Open Book / Continue Reading.
- One separate “Speak about this story” feature. Book reader stays voluntary reading/listening and has NO exercises or quizzes.

BOOK READER — SOURCE FIDELITY IS HIGHEST PRIORITY
Use the extracted reader CSS/spacing/behaviour above. Do not use the app's generic card design.
- Full-bleed purple/blue/green radial gradient canvas.
- Header back, metadata, bookmark, Aa.
- Thin top progress.
- Continuous scroll of bilingual paragraphs. Spanish is Lora 21px / 1.55; English translation below is Inter 16px. Dim inactive paragraphs and emphasize active sentence/paragraph with subtle glass panel.
- Yellow selected word pill, teal English phrase highlight.
- Popup follows each selected word and has pronunciation/meaning/close; position directly above selected word when there is room, otherwise below. Recalculate on tap and scroll; clamp horizontally and vertically; do not cover player. Use the popup arrow to point toward the token.
- Floating glass bottom player with seek track and controls: speed, voice, -10, play/pause, +10, EN.
- Add bookmark, adjustable reading typography and chapter progress.
- Prototype audio interactions may simulate play state but MUST label as demo. Do not imply a real TTS engine or actual word timings are integrated.
- No forced questions, no drills, no comprehension quiz.

PASSAGES
- Daily Passage card with topic, CEFR and reading time.
- Filters by topic and CEFR.
- Before reading show only 5–8 key terms/expressions.
- Reading view follows the shared bilingual reader patterns and tappable popup.
- After reading: distinct Source/DELE questions and separate short Pico vocabulary/expressions practice. Use demo-labelled examples; do not claim the questions are source questions unless explicitly marked as placeholders.
- Add WH comprehension question(s), concise results and return-to-library behaviour.

CONVERSATIONS
- Home: recommended scenario, clear levels/topics, useful categories.
- Conversation screen must feel immersive and excellent: speaker identity, natural dialogue turns, Spanish audio play buttons, optional translation, scenario objective, useful phrase chips, response input, record button/demo recording state, follow-up WH question prompts, answer feedback, previous/next/finish.
- Make home and inside experience stronger than a generic chat window. Show real practice sequence: prepare expressions → listen → understand → respond → ask follow-ups → speak without prompt.

DESCRIBE STUDIO
- A separate practice mode with scene prompt.
- One sentence prompt at a time, “Sentence X of Y”, functional Previous and Next which update actual prompt and sample audio.
- Hear example, record/stop, replay attempt (demo), retry, submit/feedback, text-input fallback.
- First and last boundaries disabled correctly. Preserve progress while navigating.

SETTINGS
Organize into subpages/groups: account/profile, learning level, daily target, reminder schedule/opt-in, streak alerts, reader text size/line spacing/English preference, audio voice/speed (clearly demo settings), downloads/offline storage, theme, reduce motion, accessibility, notifications permissions, privacy/data, help/about. Do not cram all details into a dense screen.

WELCOME / ONBOARDING
- Use the original asset slot for Pico Lottie: create a named placeholder container “Pico Welcome Lottie (pico_welcome_v5.json pending asset)” at the intended 360:540 aspect ratio and preserve the space. Do not draw a new mascot.
- Welcome: succinct friendly headline, Get Started, Sign In.
- Onboarding step for Spanish level and daily target; skip should work.

PROTOTYPE IMPLEMENTATION QUALITY
- Componentize by feature and reusable tokens. Keep routes/components clean; avoid a monolith.
- All primary buttons are actionable. No dead click targets.
- Add realistic empty/locked/complete/in-progress/permission-denied states.
- Data is sample/demo and clearly labelled where not actual source data.
- No API/backend/payments/analytics/speech service integrations.
- No altering curriculum or inventing production content structure.
- The final app will be ported to native Kotlin/Jetpack Compose; keep screen structure and interactions cleanly portable.

BUILD ALL MAJOR SCREENS in a cohesive responsive prototype and give a summary of what works, what is placeholder, and what remains to refine. Do not deploy/publish.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eafa96b5-b0d0-486c-9263-e3e06304f407).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
