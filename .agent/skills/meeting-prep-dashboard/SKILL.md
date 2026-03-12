---
name: meeting-prep-dashboard
description: Automated Meeting Prep Dashboard Generator. Takes a company name and meeting context, runs deep research via NotebookLM, generates a suite of AI artifacts (briefing, competitive intel, research report, quiz, flashcards, infographic, audio podcast), and builds a premium glassmorphic HTML dashboard for executive meeting prep.
---

# Automated Meeting Prep Dashboard Generator

You are an elite intelligence analyst and engineer. Given a company and meeting context, build a complete, offline-ready "Meeting Prep Dashboard" folder using NotebookLM MCP tools.

## When to use this skill
- User provides a company name and/or meeting context
- User asks for meeting prep, discovery call prep, or sales intel
- Triggered by automation (Zapier/Make watching Google Calendar for "Discovery Call" events)

## Input
Minimum required: `company_name`
Optional: `company_domain`, `meeting_date`, `meeting_type`, `contact_name`, `contact_title`

---

## Phase 0: Agent Pre-Research (Data Enrichment)

Before using NotebookLM, do your own groundwork to create high-quality seed data.

### Step 0.1 — Website Scrape
Scrape (via Firecrawl, Exa, Tavily, or Apify MCP):
- About / Company page
- Products / Services / Platform page
- Pricing page (if public)
- Team / Leadership page
- Blog / News / Press page
- Careers page (reveals growth stage and tech stack)

### Step 0.2 — External Enrichment
Search the broader web for:
- LinkedIn company page (employee count, recent posts, hiring)
- Crunchbase / PitchBook (funding rounds, investors, valuation)
- Recent news, press releases, founder interviews (last 6 months)
- Wikipedia page (if exists)
- Glassdoor (culture signals)
- YouTube videos featuring the company or founders

### Step 0.3 — Synthesize Company Profile
Create a single "Company Profile" text document containing:
- Name, HQ, founding year
- CEO/founder names and backgrounds
- Employee count range
- Funding history
- Revenue model (SaaS, services, hybrid, marketplace)
- Core products/services
- Key clients or case studies
- Direct competitors
- Recent news highlights (last 2-3 events)
- Meeting context (why are we meeting them?)

> This profile is the foundational seed for NotebookLM — it prevents hallucination.

---

## Phase 1: Notebook Preparation & Initial Ingestion

### Step 1.1 — Create Notebook
```
mcp: notebook_create
title: "Meeting Prep - [Company Name]"
```

### Step 1.2 — Inject Seed Data as Text Source
```
mcp: source_add
source_type: "text"
title: "[Company Name] — Company Profile"
text: [synthesized Company Profile from Phase 0.3]
wait: true
```

### Step 1.3 — Add Scraped URLs as Sources
Add 3-8 of the best URLs individually (company website, Wikipedia, key news):
```
mcp: source_add
source_type: "url"
url: "[each URL]"
wait: true
```

---

## Phase 2: Autonomous Deep Research

### Step 2.1 — Start Deep Research
```
mcp: research_start
query: "[Company Name] competitive landscape market trends [industry] [region] 2025 2026"
source: "web"
mode: "deep"
```
Use `mode: "deep"` for exhaustive coverage (~5 min, 40-100+ sources).
Use `mode: "fast"` if speed is critical (~30 sec, ~10 sources).

### Step 2.2 — Poll Until Complete
```
mcp: research_status
max_wait: 300
```
Wait for `status: "completed"` before proceeding.

### Step 2.3 — Batch Import Sources (CRITICAL)
**NEVER import 100+ sources at once — always batch in chunks of 20.**
```
mcp: research_import
source_indices: [0,1,2,...,19]   # batch 1
source_indices: [20,21,...,39]   # batch 2
# continue until all sources imported
```
Wait 2-3 seconds between batches.
If using `mode: "fast"`, omit `source_indices` to import all at once.

---

## Phase 3: Artifact Generation & Extraction

Output folder: `Meeting Prep - [Company Name]/`

### Step 3.1 — Executive Briefing (`01_briefing_doc.md`)
Query prompt:
> "Create a comprehensive executive pre-meeting briefing with: 1) Company Overview (background, size, leadership, financials, business model, core products, key clients, recent developments, meeting context), 2) Competitive Landscape (each competitor, their approach, client's advantage), 3) Market Opportunity (dollar figures, growth rates, government initiatives), 4) Key Talking Points (numbered, actionable), 5) Handling Objections (table: Objection | Response), 6) Recommended Next Steps (3 concrete follow-ups)."

### Step 3.2 — Deep Research Report (`02_deep_research_report.md`)
```
mcp: notebook_query
query: "Write a deep research report summarizing macro trends affecting this company's industry over the next 2 years. Include a table of the top 10 most important sources (Source Name | Why It Matters). Then summarize key themes."
```

### Step 3.3 — Competitive Intelligence (`03_competitive_intel.md`)
```
mcp: notebook_query
query: "Create a rapid competitive intelligence cheat sheet: Top 3 Things to Know (bold headline, 3-4 bullet points of evidence, 'Your angle' recommendation each), then 'Market Numbers to Drop in Conversation' (7-10 specific stats with $ and %)."
```

### Step 3.4 — Market Infographic (`04_market_infographic.png`)
```
mcp: studio_create
artifact_type: "infographic"
orientation: "portrait"
detail_level: "detailed"
confirm: true
```
Poll `studio_status`, then download to `04_market_infographic.png`.
If generation fails, skip and note in INDEX file.

### Step 3.5 — Audio Briefing Podcast (`audio_briefing.mp3`)
```
mcp: studio_create
artifact_type: "audio"
audio_format: "brief"
audio_length: "short"
confirm: true
```
Poll `studio_status`, then download to `audio_briefing.mp3`.
If still processing after 5 minutes, note as "generating" in INDEX and move on.

### Step 3.6 — Knowledge Quiz (`06_pre_call_quiz.md`)
```
mcp: studio_create
artifact_type: "quiz"
question_count: 8
difficulty: "medium"
confirm: true
```
Download with `output_format: "markdown"`.

### Step 3.7 — Flashcards (`07_flashcards.md`)
```
mcp: studio_create
artifact_type: "flashcards"
difficulty: "medium"
confirm: true
```
Download with `output_format: "markdown"`.

**Fallback:** If fewer than 8 Q&A pairs, run supplementary query:
> "Generate 10 flashcard-style Q&A pairs covering the most important facts someone should memorize before meeting with [Company Name]. Format: 'Q: [question]' and 'A: [answer]'."
Append to flashcards file.

### Step 3.8 — Slide Deck (`08_slide_deck.pdf`) [Optional]
```
mcp: studio_create
artifact_type: "slide_deck"
slide_format: "detailed_deck"
confirm: true
```

---

## Phase 4: Index File (`00_INDEX.md`)

```markdown
# Meeting Prep Package: [Company Name]
**Generated:** [timestamp]
**Meeting Date:** [date]
**Meeting Type:** [type]

## Downloaded Files
| # | File | Description |
|---|------|-------------|
| 1 | 01_briefing_doc.md | Executive pre-meeting briefing |
| 2 | 02_deep_research_report.md | Deep research summary with source table |
| 3 | 03_competitive_intel.md | Competitive intelligence cheat sheet |
| 4 | 04_market_infographic.png | Visual market landscape infographic |
| 5 | 06_pre_call_quiz.md | Knowledge test (8 questions) |
| 6 | 07_flashcards.md | Rapid-review flashcards |
| 7 | audio_briefing.mp3 | AI podcast briefing |
| 8 | index.html | Interactive dashboard |

## Cloud Resources
- **NotebookLM Notebook:** [link]
- **Research Sources:** [number] web sources analyzed

## How to Use
1. Open `index.html` in your browser for the full interactive experience
2. Or run `python3 -m http.server 8888` and visit localhost:8888
3. Listen to `audio_briefing.mp3` on your commute
```

---

## Phase 5: Premium HTML Dashboard (`index.html`)

Build a single `index.html` with ALL of the following:

### Required Structure
- **Navbar:** "Antigravity OS" branding, meeting date badge, Export PDF button
- **Header:** Company name, subtitle, embedded audio player with animated visualizer bars
- **Sidebar:** 6 tabs — Executive Briefing, Competitive Intel, Deep Research, Knowledge Test, Flashcards, Market Infographic
- **Content area:** Dynamic rendering per tab

### Tab Implementation Details

**Tabs 1-3 (Briefing, Intel, Research):** Store raw markdown in `<script type="text/markdown" id="md-[tabname]">` blocks. Parse and render with marked.js on tab click.

**Quiz tab:** Interactive quiz — NOT markdown. Build with:
- Clickable radio-button option cards
- Green ✓ / Red ✗ visual feedback on answer selection
- Score counter appearing after all questions answered
- Content sourced from downloaded quiz file

**Flashcards tab:** Interactive flashcards — NOT markdown. Build with:
- 3D flip animation (`perspective` + `rotateY(180deg)`)
- Purple gradient front (Question), gold accent back (Answer)
- Left/right arrow navigation + card counter
- Progress dots below card
- Content sourced from downloaded flashcards file

**Market Infographic tab:** Render natively with JS returning HTML `<img>` pointing to `04_market_infographic.png`. Do NOT use markdown (the `<img>` tag will be escaped).

**Audio player:** `<audio>` element pointing to `audio_briefing.mp3` with play/pause toggle and animated visualizer bars.

### Styling Requirements
- **Theme:** Dark mode — background `#08080c`, purple/blue radial gradients
- **Colour preferences:** Blue + gold accents
- **Glassmorphism:** `backdrop-filter: blur(10px)`, transparent white backgrounds, subtle borders
- **Font:** Inter from Google Fonts
- **Icons:** Font Awesome 6
- **CSS:** Tailwind CSS via CDN
- **Markdown styling:** Custom CSS for h1-h3, p, ul, li, strong, a, table, th, td within `.markdown-content`
- **Quality bar:** Must feel like a product, not a prototype — smooth transitions, crisp typography, animated elements

---

## File Naming Convention
```
Meeting Prep - [Company Name]/
  00_INDEX.md
  01_briefing_doc.md
  02_deep_research_report.md
  03_competitive_intel.md
  04_market_infographic.png
  06_pre_call_quiz.md
  07_flashcards.md
  08_slide_deck.pdf
  audio_briefing.mp3
  index.html
```

---

## Key Constraints

- **Batch imports are non-negotiable:** Never bulk-import 100+ sources. Always chunk in 20s with 2-3s waits between batches.
- **Data isolation:** Each client gets its own NotebookLM notebook. Never reuse across clients.
- **Fail gracefully:** Skip failed artifacts, note them in INDEX, dashboard still works without them.
- **Security:** Never leak API keys, MCP tokens, or credentials into the HTML. Local only.
- **Aesthetics are non-negotiable:** Dark mode, glassmorphism, smooth transitions, premium feel.
