# Projects Section Specification

## Purpose

Build the projects section of Wilmar Putz's personal portfolio.

This section is an archive of things that were built over time:

- client websites;
- paid projects;
- personal product ideas;
- community projects;
- tools;
- experiments;
- startup concepts;
- small operational solutions;
- projects still in development;
- projects that were paused or archived.

This is not a conventional agency portfolio.

It must not imply that every project was large, profitable, public, polished or successful.

The goal is to communicate a real pattern of building:

- identifying problems;
- testing ideas;
- building first versions;
- delivering work for real people;
- working with communities;
- learning by shipping;
- abandoning or pausing things when they no longer made sense;
- continuing to build.

## Relationship to the main portfolio

The main portfolio has two separate but connected systems:

```text
STORY / TIMELINE
The events, places, work and decisions that shaped the person.

PROJECTS
The tangible things built along that path.
```

The projects section must not repeat the complete life timeline.

A project may link to its related timeline moment, but the projects page should focus on:

- what it was;
- who it was for;
- what was built;
- current status;
- images and proof;
- project context;
- relevant links.

## Core narrative

The section should feel like:

```text
Not everything became a company.
Not everything stayed online.
Not everything was large.

But all of it was built.
```

Do not use this exact copy as a mandatory page headline unless explicitly chosen later.

It is a tone reference, not final UI copy.

## Page routes

```text
/projects
/projects/[slug]
/projects/archive
```

Examples:

```text
/projects/cs2-stackfinder
/projects/hosty
/projects/neptune-developments
/projects/sweet-apllo
/projects/coinheads-gallery
/projects/raspadinha
/projects/trackerfit
/projects/sportsbuddy
/projects/theo
/projects/folklore
/projects/runes-forecast
/projects/bullstoken
/projects/cj
/projects/archive
```

Do not create a separate route for every archive-only experiment in the first release.

## Information architecture

The `/projects` index must contain these groups, in this order:

```text
01 / SELECTED BUILDS
02 / BUILT FOR REAL PEOPLE
03 / EXPERIMENTS & IDEAS
04 / THE ARCHIVE
```

### 01 / Selected Builds

These projects receive the strongest visual treatment and can have full detail pages:

- CS2 Stackfinder
- Hosty
- Neptune Developments
- Sweet Apllo
- Coinheads Gallery

### 02 / Built for Real People

These are practical builds for specific people, businesses or real operational needs:

- Raspadinha
- Royal Dough
- M3X
- Small Builds

### 03 / Experiments & Ideas

These are personal concepts, startup experiments, bootcamp projects or community explorations:

- Trackerfit
- SportsBuddy
- THEO
- Folklore
- Runes Forecast
- Bullstoken
- CJ

### 04 / The Archive

These projects are part of the journey but should not compete visually with selected work:

- neural-potty
- transformacaobot
- rescript
- dogproduct
- aliviatico
- whitealiviati
- Floppy
- Other small or unclassified repositories

Explicitly exclude from the public projects section:

- dom-automator
- v0-verificador-irs-jovem

Do not show excluded projects in the archive, navigation or search.

---

# Visual Direction

## Primary visual reference

The section is inspired by the following interaction model:

- Large project rows or horizontal bands.
- Full-width visual impact.
- Strong typography over colour or imagery.
- Repeated sequence of projects.
- Pixel-arrow navigation.
- An individual detail page with a short visual case-study format.
- Previous and next project navigation.

Do not copy any external website directly.

Adapt the interaction logic and editorial energy into the existing portfolio design system.

## Overall visual identity

Use the existing personal portfolio design system as the source of truth:

```text
Brand orange: #FF7A1A
Near-black: #0A0A0A
Warm off-white: #F7F3EC
Charcoal: #242424
Signal red: #D83A2E
```

Do not introduce blue, purple, pink, gradient effects or extra brand palettes solely to imitate the visual reference.

The project artwork, screenshots and client materials may contain other colours inside their image frames. The interface itself must remain within the portfolio palette.

## Visual principle

Each project row is a distinct visual chapter.

Each row may vary in:

- background treatment;
- image position;
- image crop;
- content alignment;
- colour inversion;
- scale of project name;
- icon/detail;
- amount of visible image;
- project type marker.

Each row must still feel part of one coherent system.

Do not create a uniform grid of cards.

Do not make every project row visually identical.

Do not make variation random.

Variation must be determined by:
- project importance;
- real available imagery;
- project type;
- current status;
- project personality;
- content amount.

## Background rule

The main canvas/background of `/projects` is orange.

```css
--projects-background: #FF7A1A;
```

The project rows may use:

- orange background with black typography;
- near-black background with off-white typography;
- off-white background with near-black typography;
- split orange and black composition;
- orange background with an off-white image window;
- black background with an off-white image window.

Do not use gradients.

Do not use pale pastel alternations.

Do not turn each project into an unrelated colour theme.

---

# Projects Index Page

## Page purpose

The index page is an editorial directory, not a gallery of small cards.

It should feel like a sequence of projects passing through the screen.

Each project must be understandable before it is opened.

Each project row must communicate:

- project name;
- year or date range;
- category/type;
- current status;
- one short sentence;
- one visual clue;
- clear indication that it is clickable.

## Suggested page structure

```text
[ PERSISTENT NAVBAR ]

PROJECTS
A personal archive of things I built,
tested, delivered and sometimes left behind.

[ 01 / SELECTED BUILDS ]

[ Project row 01 ]
[ Project row 02 ]
[ Project row 03 ]
[ Project row 04 ]
[ Project row 05 ]

[ 02 / BUILT FOR REAL PEOPLE ]

[ Project row 06 ]
[ Project row 07 ]
[ Project row 08 ]
[ Project row 09 ]

[ 03 / EXPERIMENTS & IDEAS ]

[ Project row 10 ]
[ Project row 11 ]
[ Project row 12 ]
[...]

[ 04 / THE ARCHIVE ]

[ Compact archive list / expandable index ]

[ FOOTER ]
```

## Page header

The header must be minimal.

Recommended English copy:

```text
PROJECTS

Things I built, tested, delivered
and sometimes left behind.
```

Alternative:

```text
PROJECT ARCHIVE

A record of things that became real.
```

Use only one final version after approval.

Do not use:

```text
My portfolio
Selected work
Case studies
My expertise
Design and development work
```

unless the user explicitly chooses one of these labels later.

## Group headers

Each group begins with an editorial divider.

Format:

```text
01 / SELECTED BUILDS
```

Optional supporting sentence:

```text
The projects with the most context, delivery or unfinished ambition.
```

Use this only if the final layout needs it.

### Group copy

#### Selected Builds

```text
The projects with the most context,
delivery or unfinished ambition.
```

#### Built for Real People

```text
Small and practical things made
for actual people and businesses.
```

#### Experiments & Ideas

```text
Things built to test an idea,
learn a system or follow curiosity.
```

#### The Archive

```text
Not everything stayed alive.
It still belongs to the record.
```

---

# Project Row System

## Purpose

A project row is the primary navigation unit on `/projects`.

It is not a generic card.

It behaves like a wide horizontal project chapter.

## Required content

Every project row must contain:

```text
1. Project number or index
2. Year / date range
3. Project name
4. Type or category
5. Current status
6. Short description
7. One visual asset or visual detail
8. Pixel-arrow / clear link indicator
```

## Project row anatomy

```text
┌─────────────────────────────────────────────────────────────────────┐
│  01 / 2026                     [ visual / screenshot / detail ]    │
│                                                                     │
│  CS2 STACKFINDER                                               >>   │
│                                                                     │
│  COMMUNITY TOOL / STILL DEVELOPING                                 │
│  A Counter-Strike project built around the real problem             │
│  of finding the right people to play with.                          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

The exact placement may change by row.

## Required states

### Default

- Project name is immediately visible.
- Year, type and status are visible.
- Image is visible or represented through a visual crop.
- Row has a clear border/separation from adjacent rows.
- Arrow is visible.
- Text is readable.

### Hover

On pointer devices, a row may:

- expand image area;
- reveal more of the screenshot;
- invert colours;
- move the arrow slightly;
- increase image contrast;
- shift a label by a few pixels;
- reveal a small project-specific detail.

Do not hide the project name, status or click affordance behind hover.

### Focus

Keyboard focus must:

- have a clear high-contrast outline;
- show that the full row is interactive;
- preserve text legibility;
- not rely only on colour.

### Active / pressed

- Use immediate visual feedback.
- May invert orange/black or shift the project content by a few pixels.
- Must not create long loading confusion.

## Row sizes

Use three row classes.

### Large / featured row

Use for:

- CS2 Stackfinder
- Hosty
- Neptune Developments
- Sweet Apllo
- Coinheads Gallery

Characteristics:

- Minimum desktop height: 60vh or similar large editorial height.
- Large project title.
- Large image or multiple image crops.
- More prominent visual detail.
- Stronger hover/reveal behavior.

### Standard row

Use for:

- Raspadinha
- Royal Dough
- M3X
- Trackerfit
- SportsBuddy
- THEO
- Folklore
- Runes Forecast
- Bullstoken
- CJ

Characteristics:

- Desktop height: approximately 34–48vh.
- One image window or smaller screenshot.
- Short description.
- Less visual dominance than featured rows.

### Compact archive item

Use for archive projects only.

Characteristics:

- Small row height.
- No full-size image required.
- Repository/project name.
- Type/status.
- Optional year.
- Expandable description only if needed.
- Must not visually compete with selected builds.

## Row variation map

This map gives intentional variation without turning the page into visual chaos.

| Project | Size | Background | Image placement | Accent/detail |
|---|---|---|---|---|
| CS2 Stackfinder | Large | Black | Right, large screenshot/product UI | Pixel crosshair, squad marker, or data-grid fragment |
| Hosty | Large | Orange | Left or center device mockup/screenshots | Map pin, chat bubble, concierge marker |
| Neptune Developments | Large | Off-white | Full-width architectural/site screenshot crop | Construction grid / project location marker |
| Sweet Apllo | Large | Orange | Right/center product and site screenshots | Order ticket, WhatsApp-like message symbol without branding |
| Coinheads Gallery | Large | Black | Gallery/screenshot collage | Pixel frame, download arrow, collection count block |
| Raspadinha | Standard | Off-white | Small operational UI screenshot | Scratch-card grid / cash-total blocks |
| Royal Dough | Standard | Orange | Food/website screenshot | Menu line / doughnut-like circular form if approved |
| M3X | Standard | Black | Food/website screenshot | Menu/order marker |
| Trackerfit | Standard | Orange | App UI screenshots | Points meter / checklist blocks |
| SportsBuddy | Standard | Off-white | Product/app screenshots | Route line / training pair marker |
| THEO | Standard | Black | Existing assets or concept artefact | Route / low-emission mobility marker |
| Folklore | Standard | Orange | Landing-page screenshot | Community node / Discord-style generic bubble |
| Runes Forecast | Standard | Off-white | Tool screenshot | Abstract chart/grid, no financial-performance claims |
| Bullstoken | Standard | Black | Launch-page screenshot | Token-like circle, no investment messaging |
| CJ | Standard | Orange | Launch-page screenshot | Bitcoin/Rune-inspired abstract block, no logo use |
| Archive | Compact | Black/orange alternating | Optional thumbnail | Repository-index aesthetic |

This is not a final visual mockup. It is an implementation constraint map.

## Pixel arrow system

Use a recurring pixel arrow to communicate navigation.

Examples:

```text
>>
>>>
→
```

The preferred form is a custom pixel-arrow SVG or CSS pixel construction.

Rules:

- Arrow must be accessible.
- Arrow must not rely on hover to appear.
- Arrow can animate with a small horizontal movement.
- Arrow must not use a generic rounded icon button.
- Arrow colour follows row contrast:
  - black on orange/off-white;
  - off-white on black.

## Project status system

Render statuses in concise uppercase labels.

```text
LIVE
STILL DEVELOPING
IN USE
PAUSED
ARCHIVED
DELIVERED
```

Use status labels factually.

### Status colour behavior

Do not rely only on colour.

Possible visual cues:

```text
LIVE               solid square marker
STILL DEVELOPING   moving/pulsing square marker, respecting reduced motion
IN USE             outlined square with fill
PAUSED             half-filled square
ARCHIVED           empty outlined square
DELIVERED          check-like geometric mark
```

Use only if the design remains simple.

## Project type labels

Use one primary type per project row, with one optional secondary type.

Examples:

```text
COMMUNITY TOOL
CLIENT WEBSITE
PAID PROJECT
PRODUCT CONCEPT
OPERATIONAL TOOL
STARTUP CONCEPT
BOOTCAMP PROJECT
COMMUNITY LANDING PAGE
CRYPTO EXPERIMENT
```

Do not overload rows with many tags.

---

# Image and Asset System

## Principle

Use real project assets as the primary proof.

Possible assets include:

- live site screenshots;
- desktop screenshots;
- mobile screenshots;
- product interface screenshots;
- original design material;
- project photos;
- workflow screenshots;
- deployment screenshots;
- repository/documentation fragments;
- original pixel-art chapter illustrations;
- short screen recordings, only if later approved.

Do not use generic stock images to represent work that already has real visual proof.

## Image hierarchy

### Primary project image

Each selected build should have:

```text
1 primary cover image
```

Use one of:

- a full-page website screenshot;
- a strong crop of the real product;
- a real project photo;
- a collage of two or three screenshots;
- a relevant original project artefact.

### Secondary images

A project detail page may have:

```text
2–6 secondary images
```

Examples:

- homepage desktop;
- mobile version;
- form/order flow;
- product UI;
- a detail crop;
- an early version;
- a project image or document;
- a code/repository fragment only when it tells a useful story.

### Pixel art usage

Pixel art can be used as:

- cover texture;
- transition image;
- project marker;
- empty/fallback image;
- small visual accent;
- chapter connection between Timeline and Projects;
- illustration in a project without usable screenshots.

Pixel art must not be used to pretend that a project had a finished product interface when it did not.

## Screenshot treatment

Screenshots should feel deliberate, not like random browser captures.

Rules:

- Use clean crops.
- Remove browser chrome unless it adds relevant context.
- Use project screens at a readable size.
- Preserve aspect ratio.
- Use black/off-white/orange frames from the design system.
- Use sharp or lightly rounded corners only.
- Do not put screenshots inside generic device mockups unless the original screen needs device context.
- Do not use excessive shadows.
- Do not add gradients.
- Do not fake UI screens.
- Do not stretch screenshots.
- Do not use low-quality screenshots when a better source is available.

## Asset paths

Use a clear public-asset structure:

```text
/public/images/projects/
  cs2-stackfinder/
    cover.webp
    interface-01.webp
    interface-02.webp

  hosty/
    cover.webp
    whatsapp-flow.webp
    maps-flow.webp
    llm-flow.webp

  neptune-developments/
    cover.webp
    homepage-desktop.webp
    projects-section.webp
    contact-flow.webp

  sweet-apllo/
    cover.webp
    homepage.webp
    order-form.webp
    mobile.webp

  coinheads-gallery/
    cover.webp
    gallery-grid.webp
    download-flow.webp

  raspadinha/
    cover.webp
    closing-tool.webp

  trackerfit/
    cover.webp
    tasks.webp
    points.webp

  sportsbuddy/
    cover.webp
    match-flow.webp

  theo/
    cover.webp

  folklore/
    cover.webp

  runes-forecast/
    cover.webp

  bullstoken/
    cover.webp

  cj/
    cover.webp

  archive/
    ...
```

Use `.webp` or `.avif` for optimised production assets where appropriate.

Keep original source files outside the public folder if necessary.

## Asset metadata

Every image must include:

```ts
type ProjectImage = {
  src: string;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
  kind:
    | "screenshot"
    | "mobile-screenshot"
    | "project-photo"
    | "workflow"
    | "archive"
    | "pixel-art"
    | "document";
  priority?: boolean;
};
```

Do not write generic alt text such as:

```text
Project image
Website screenshot
Image of project
```

Use factual alt text:

```text
Desktop view of the Sweet Apllo landing page showing candy-apple products and the order call to action.
```

---

# Project Detail Page System

## Purpose

A project detail page gives quick context and proof.

It is not required to become a long, artificial UX case study.

The page should answer:

```text
What was it?
Why did it exist?
Who was it for?
What did I build?
What is the status now?
What can the visitor see or visit?
```

## Required page sections

Every full project page must contain the following sections in this order.

### 01 / Project Header

Required elements:

```text
[TYPE] / [YEAR] / [STATUS]

PROJECT NAME

One-sentence project statement.

[Live site] [Repository] [Back to projects]
```

Only show a link that actually exists and is safe/public to display.

Example:

```text
CLIENT WEBSITE / 2025 / LIVE

NEPTUNE DEVELOPMENTS

A live website for a civil construction company,
built to present current and future developments
and create clear contact paths.

[ VISIT WEBSITE ]
```

### 02 / Hero Asset

- One primary real image.
- Could be a large screenshot, a collage or a project visual.
- Must not be merely decorative.
- Must work on mobile.
- Must have accurate alt text.

### 03 / What it was

Heading:

```text
WHAT WAS IT?
```

Content:

- One short paragraph.
- Factual.
- No inflated business claim.
- Explain the project context.

### 04 / What I built

Heading:

```text
WHAT I BUILT
```

Content:

- One short paragraph or 3–5 factual bullets.
- Mention only confirmed contributions.
- Separate client-provided assets from Wilmar's work when relevant.
- Do not claim design/branding ownership when the client provided graphic material.

### 05 / Evidence / Images

Heading options:

```text
THE BUILD
SCREENS
INSIDE THE PROJECT
WHAT EXISTED
```

Use one final label consistently or choose by project type.

Show 2–6 images.

Each image must have:
- accurate alt text;
- optional short caption;
- good crop;
- no ornamental filler.

### 06 / Status and Notes

Heading:

```text
STATUS
```

Display:

```text
LIVE
PAUSED
ARCHIVED
IN USE
STILL DEVELOPING
```

Optional note examples:

```text
The original version is no longer functional.
```

```text
Still used in a real business workflow.
```

```text
Still being built. Features and scope may change.
```

```text
The collection still exists, but the gallery is no longer active.
```

### 07 / Project facts

Optional, but recommended for selected builds.

Format:

```text
YEAR
2025

TYPE
CLIENT WEBSITE

STATUS
LIVE

ROLE
Development / implementation / deployment

LINK
neptune-developments.com
```

Only include role labels that are accurate.

Do not list every library, framework or tool unless it provides meaningful context.

### 08 / Next / Previous

Use sequence navigation at the end of every project detail page.

```text
← PREVIOUS PROJECT

COINHEADS GALLERY

NEXT PROJECT →

SWEET APLLO
```

Include project position:

```text
04 / 15
```

or:

```text
04 / SELECTED BUILDS
```

The navigation must not force users to return to the index after every project.

## Detail page layout rule

The page can vary slightly by project, but preserve the system:

- clear project header;
- primary visual;
- short context;
- evidence;
- status;
- previous/next navigation.

Do not create a completely different page template for each project.

Variation should come from real images and project content, not from inconsistent layouts.

---

# Project Content

## Locale model

All public project copy must support:

```text
English: en
Portuguese: pt
German: de
```

Do not create separate visual components per language.

Use one typed content source.

```ts
export type Locale = "en" | "pt" | "de";

export type LocalizedText = {
  title: string;
  shortDescription: string;
  intro: string;
  whatWasIt: string;
  whatIBuilt?: string[];
  statusNote?: string;
  alt: string;
};

export type Project = {
  id: string;
  slug: string;
  order: number;
  year: string;
  group:
    | "selected-builds"
    | "built-for-real-people"
    | "experiments-and-ideas"
    | "archive";
  status:
    | "live"
    | "still-developing"
    | "in-use"
    | "delivered"
    | "paused"
    | "archived"
    | "prototype"
    | "unclassified";
  primaryType: string;
  secondaryType?: string;
  images: ProjectImage[];
  externalUrl?: string;
  repositoryUrl?: string;
  timelineId?: string;
  translations: Record<Locale, LocalizedText>;
};
```

## Approved project content

Use `docs/projects-content.md` as the canonical source for:

- project facts;
- project groups;
- statuses;
- translations;
- copy;
- exclusions;
- confirmation items.

Do not invent claims beyond that document.

If information is missing:

- omit it;
- use a neutral statement;
- add it to an internal content-needed list;
- do not guess.

---

# Project List Order

Use the following public order unless changed later.

## Selected Builds

```text
01 / CS2 Stackfinder
02 / Hosty
03 / Neptune Developments
04 / Sweet Apllo
05 / Coinheads Gallery
```

## Built for Real People

```text
06 / Raspadinha
07 / Royal Dough
08 / M3X
09 / Small Builds
```

## Experiments & Ideas

```text
10 / Trackerfit
11 / SportsBuddy
12 / THEO
13 / Folklore
14 / Runes Forecast
15 / Bullstoken
16 / CJ
```

## Archive

```text
17 / Conversion Page Experiments
18 / Floppy
19 / Other Small Repositories
```

The numeric order is a visual navigation order, not a claim of project importance or chronology.

---

# Project-Specific Visual Guidance

## CS2 Stackfinder

```text
Primary type: COMMUNITY TOOL
Status: STILL DEVELOPING
Visual source: real product screenshots, FACEIT-related interface only if safe to display
Suggested row treatment: black background, large UI crop, orange details
Suggested visual symbol: abstract crosshair, stack/squad marker, data-grid fragment
```

Do not:
- claim finished matchmaking;
- show unconfirmed FACEIT data;
- use CS2 copyrighted game imagery unless explicitly allowed;
- make it look like a generic esports ad.

## Hosty

```text
Primary type: PRODUCT CONCEPT
Status: PAUSED
Visual source: original screenshots of website, WhatsApp flows, maps flows, LLM response flow
Suggested row treatment: orange base, off-white interface window, black type
Suggested visual symbol: generic map pin, generic conversation block, guest-information marker
```

Do not:
- pretend the project is still functional;
- claim autonomous AI capabilities beyond what existed;
- use WhatsApp branding unless permitted;
- expose private API keys, guest data or private conversations.

## Neptune Developments

```text
Primary type: CLIENT WEBSITE
Status: LIVE
Visual source: live-site screenshots and client-approved material
Suggested row treatment: off-white background, black typography, large website/architecture crop
Suggested visual symbol: construction grid, blueprint-like geometry, project-location marker
```

Do not:
- claim ownership of client graphic materials;
- claim architecture or construction work;
- show private leads/contact submissions.

## Sweet Apllo

```text
Primary type: CLIENT LANDING PAGE
Status: LIVE
Visual source: live-site screenshots and client-approved product visuals
Suggested row treatment: orange background, black title, product/site imagery window
Suggested visual symbol: order card, generic message/order flow, apple/candy-inspired geometric object only if approved
```

Do not:
- call it full e-commerce;
- claim online payments if not implemented;
- expose customer order data;
- use branded WhatsApp UI unless permitted.

## Coinheads Gallery

```text
Primary type: PAID COMMUNITY PROJECT
Status: ARCHIVED
Visual source: gallery screenshots, collection imagery only if permitted
Suggested row treatment: black background, off-white image frames, orange download marker
Suggested visual symbol: gallery frame, download arrow, collection index block
```

Do not:
- make investment claims;
- mention sales or near-sold-out claims unless confirmed for publication;
- imply the gallery remains active;
- use collection art without confirming rights to display it.

## Raspadinha

```text
Primary type: OPERATIONAL TOOL
Status: IN USE
Visual source: anonymised screenshots or recreated demonstration data
Suggested row treatment: off-white background, black type, orange total/number blocks
Suggested visual symbol: scratch-grid pattern, total block, receipt-like mark
```

Do not:
- reveal business financial data;
- show confidential daily totals;
- exaggerate the scope;
- frame it as a fintech product.

## Trackerfit

```text
Primary type: PERSONAL PRODUCT EXPERIMENT
Status: PAUSED
Visual source: app screenshots, mockups or original interface assets
Suggested row treatment: orange base, black/off-white task blocks
Suggested visual symbol: checklist, points grid, morning icon
```

Do not:
- claim the product is active;
- make health or behavior-change promises;
- call it a clinically validated tool.

## SportsBuddy

```text
Primary type: BOOTCAMP PROJECT
Status: ARCHIVED
Visual source: final-project screenshots and presentation material
Suggested row treatment: off-white base, orange route line, black type
Suggested visual symbol: two route points, training pair, simple activity marker
```

Do not:
- claim active users;
- describe it as a live platform;
- compare it directly to modern competitor products.

## THEO

```text
Primary type: STARTUP CONCEPT
Status: ARCHIVED
Visual source: original logos, decks, prototypes or approved concept material
Suggested row treatment: black base, orange route/energy accent
Suggested visual symbol: low-emission route, reward token shape, mobility marker
```

Do not:
- claim fundraising;
- imply current operation;
- use sustainability impact numbers that were not measured.

## Folklore

```text
Primary type: COMMUNITY LANDING PAGE
Status: ARCHIVED
Visual source: old website screenshots, brand fragments or archive material
Suggested row treatment: orange base, black/off-white community nodes
Suggested visual symbol: network node, generic chat bubble, landing-page fragment
```

Do not:
- imply that the community is active;
- make investment promises;
- use Discord or Twitter branding unless permitted.

## Runes Forecast

```text
Primary type: CRYPTO PORTFOLIO SIMULATOR
Status: ARCHIVED
Visual source: original tool screenshots
Suggested row treatment: off-white base, black grid, orange highlight
Suggested visual symbol: abstract scenario curve, calculator block, asset-grid fragment
```

Do not:
- provide financial advice;
- display fake returns;
- claim live market accuracy.

## Bullstoken

```text
Primary type: TOKEN LAUNCH PAGE
Status: ARCHIVED
Visual source: original page screenshots
Suggested row treatment: black base, orange token-like geometry
Suggested visual symbol: abstract circle/block, launch arrow
```

Do not:
- make investment claims;
- show token price or performance;
- imply availability.

## CJ

```text
Primary type: RUNES TOKEN LAUNCH PAGE
Status: ARCHIVED
Visual source: original page screenshots
Suggested row treatment: orange base, black abstract rune/grid
Suggested visual symbol: abstract block pattern, launch marker
```

Do not:
- make investment claims;
- show price, returns or availability;
- use Bitcoin logos without permission.

---

# Interaction Requirements

## Index page

Required:

- Entire project row is clickable.
- Project rows link to detail pages where available.
- Archive items may expand inline or go to `/projects/archive`.
- Pointer hover effects must be optional enhancement.
- Keyboard users can reach and activate every row.
- Status/type information is visible without hover.
- Use semantic links (`<a>`) for navigation.
- Do not use only `onClick` on non-semantic divs.

## Detail page

Required:

- Direct URL for each project.
- Browser back button works.
- Project images can be viewed without breaking layout.
- External links open with safe target behavior when needed.
- Previous/next navigation is semantic and visible.
- Text can be read without animation.
- Full project pages work with JavaScript disabled as far as possible.

## Motion

Use motion as support, not the main content.

Allowed:

- image reveal;
- 4–12px text/arrow shift;
- row expansion;
- colour inversion;
- clip-path image reveal;
- subtle project number progress animation;
- image crop change.

Avoid:

- full-screen auto-play media;
- parallax overload;
- scrolling that traps the visitor;
- long page transitions;
- every row moving at once;
- bounce animation;
- excessive rotation;
- animation that delays navigation.

Respect:

```css
@media (prefers-reduced-motion: reduce) {
  /* reduce or disable non-essential motion */
}
```

---

# Responsive Requirements

## Desktop

- Project index uses full-width editorial rows.
- Featured projects receive large visual treatment.
- Images may be placed asymmetrically.
- Navbar remains usable.
- Row text does not become too wide to read.
- Pixel arrows remain visible.
- Hover enhancement may be used.

## Tablet

- Preserve horizontal row feeling.
- Reduce title scale.
- Rebalance image/text proportions.
- Avoid cropped text.
- Keep status/type readable.

## Mobile

- Project rows become stacked vertical modules.
- Do not preserve desktop side-by-side layout at the cost of readability.
- Project image may appear above or below content.
- Full project title must remain visible.
- Arrow remains a clear touch target.
- No hover-only information.
- Use image sizes that do not create excessive page weight.
- Detail pages should show one image at a time or a simple scroll gallery.
- Previous/next project navigation remains visible and large enough to tap.

---

# Accessibility Requirements

Every project page and row must support:

- semantic headings;
- semantic links;
- keyboard navigation;
- visible focus state;
- descriptive localized alt text;
- sufficient contrast;
- status not communicated by colour alone;
- readable text over image;
- reduced-motion support;
- touch targets of at least practical mobile size;
- no essential content only on hover;
- no automatic visual media that cannot be paused.

If text overlays an image:

- add solid colour overlay/block as needed;
- ensure readable contrast;
- do not rely on the image alone.

---

# Implementation Data Model

Use typed project data. Do not hard-code content into components.

```ts
export type Locale = "en" | "pt" | "de";

export type ProjectStatus =
  | "live"
  | "still-developing"
  | "in-use"
  | "delivered"
  | "paused"
  | "archived"
  | "prototype"
  | "unclassified";

export type ProjectGroup =
  | "selected-builds"
  | "built-for-real-people"
  | "experiments-and-ideas"
  | "archive";

export type ProjectImageKind =
  | "screenshot"
  | "mobile-screenshot"
  | "project-photo"
  | "workflow"
  | "archive"
  | "pixel-art"
  | "document";

export type ProjectImage = {
  src: string;
  kind: ProjectImageKind;
  priority?: boolean;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
};

export type ProjectLocalizedContent = {
  title: string;
  shortDescription: string;
  intro: string;
  whatWasIt: string;
  whatIBuilt?: string[];
  statusNote?: string;
};

export type Project = {
  id: string;
  slug: string;
  order: number;
  year: string;
  group: ProjectGroup;
  status: ProjectStatus;
  primaryType: string;
  secondaryType?: string;
  externalUrl?: string;
  repositoryUrl?: string;
  timelineId?: string;
  images: ProjectImage[];
  translations: Record<Locale, ProjectLocalizedContent>;
};
```

## Suggested component structure

```text
src/
  app/
    projects/
      page.tsx
      archive/
        page.tsx
      [slug]/
        page.tsx

  components/
    projects/
      projects-index-header.tsx
      projects-group-header.tsx
      project-row.tsx
      project-row-visual.tsx
      project-status.tsx
      project-type-label.tsx
      pixel-arrow.tsx
      project-detail-header.tsx
      project-image-gallery.tsx
      project-facts.tsx
      project-navigation.tsx
      archive-project-list.tsx

  content/
    projects.ts
    project-translations.ts

  public/
    images/
      projects/
```

## Implementation sequence

Follow this order.

### Phase 01 — Content and data

1. Create `content/projects.ts`.
2. Add the approved project records from `docs/projects-content.md`.
3. Add English, Portuguese and German content.
4. Add image-path placeholders.
5. Add statuses, groups and types.
6. Exclude explicitly excluded projects.

### Phase 02 — Static index

1. Build `/projects`.
2. Add header and group sections.
3. Build static project rows.
4. Implement visual variation map.
5. Add image placeholders where real assets are not yet ready.
6. Add semantic project links.
7. Build compact archive section.

### Phase 03 — Detail pages

1. Build `/projects/[slug]`.
2. Add header, hero asset, context, what was built, image gallery, facts, status and project navigation.
3. Only expose pages with approved content.
4. Keep unfinished pages out of public navigation until ready.

### Phase 04 — Assets

1. Collect original screenshots and real imagery.
2. Rename and organise files under `/public/images/projects`.
3. Create WebP/AVIF versions as appropriate.
4. Add localized alt text.
5. Replace placeholders gradually.
6. Check client/community permission before publishing sensitive or third-party material.

### Phase 05 — Interaction and refinement

1. Add hover and focus states.
2. Add restrained image reveals.
3. Add previous/next navigation.
4. Test keyboard navigation.
5. Test mobile layout.
6. Test reduced-motion mode.
7. Audit text contrast.
8. Optimize image loading and layout stability.

Do not begin with complex motion or custom scroll effects.

---

# Cursor Implementation Prompt

Use this prompt when starting implementation:

```text
Read these documents before making changes:

- docs/project-brief.md
- docs/design-system.md
- docs/projects-content.md
- docs/projects-section-spec.md

Implement the Projects section exactly according to the specifications.

Before writing code:
1. Inspect the current Next.js project structure.
2. Identify the current locale/i18n strategy.
3. Identify styling conventions and existing components.
4. Identify available project assets and image paths.
5. List the files you will create or modify.

Then implement Phase 01 and Phase 02 only:
- typed project content data;
- project grouping;
- localization support;
- `/projects` index page;
- semantic full-width project rows;
- group headers;
- status and type labels;
- image placeholders and image support;
- compact archive section;
- responsive layout;
- keyboard and focus accessibility.

Do not implement advanced motion, pinned scrolling, GSAP, Lenis, video backgrounds, fake project screenshots, generic card grids or project detail pages yet.

Do not invent project facts, outcomes, technologies, images, client names, live URLs or claims not included in docs/projects-content.md.

Use real project screenshots when provided. Use a clearly labelled placeholder only when an approved asset is unavailable.

Keep the portfolio palette:
- orange #FF7A1A
- near-black #0A0A0A
- warm off-white #F7F3EC
- charcoal #242424
- signal red #D83A2E only when functionally justified

Do not use gradients, glassmorphism, generic SaaS cards, pill-heavy UI or corporate marketing copy.
```

---

# Acceptance Criteria

The projects section is ready for its first release when:

- `/projects` exists and is accessible from the navbar.
- The page uses a large editorial project-row system rather than a grid of generic cards.
- Every visible project has a name, period, type, status, short description, visual area and clear link indicator.
- Projects are grouped into Selected Builds, Built for Real People, Experiments & Ideas and The Archive.
- The visual system varies intentionally without becoming inconsistent.
- Real screenshots and existing project images are used wherever available.
- Pixel art is used as supporting identity, not as fake evidence.
- The page works in English, Portuguese and German.
- Project statuses are factually correct.
- Explicitly excluded projects do not appear.
- Keyboard navigation and focus states work.
- Mobile layout is readable and usable.
- No generic portfolio copy, fake achievements, invented metrics or unconfirmed claims are introduced.
- The project section feels like a personal archive of building, not an agency sales deck.