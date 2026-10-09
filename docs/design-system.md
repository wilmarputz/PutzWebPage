# Design System — Wilmar Putz Personal Portfolio

## Design intent

The visual system must feel personal, graphic, bold, editorial, and slightly playful.

It should combine:

- Strong orange visual identity.
- Near-black structural elements.
- Warm off-white content surfaces.
- Pixel-art identity references.
- Editorial grid discipline.
- Sharp, high-contrast composition.
- Interactive states that feel deliberate rather than decorative.

The design should not resemble:

- A generic SaaS dashboard.
- A startup landing page.
- A minimal white developer portfolio.
- A corporate agency website.
- A glassmorphism interface.
- A rounded-card UI kit.
- A gaming website overloaded with effects.
- A children’s website.

## Core palette

Use the following colors as the base palette.

```css
:root {
  /* Brand / dominant field */
  --color-orange: #FF7A1A;

  /* Core neutrals */
  --color-black: #0A0A0A;
  --color-charcoal: #242424;
  --color-off-white: #F7F3EC;

  /* Supporting colors */
  --color-muted-dark: #4A4A4A;
  --color-muted-light: #B9B4AB;
  --color-red: #D83A2E;

  /* Semantic tokens */
  --color-background: var(--color-orange);
  --color-surface-dark: var(--color-black);
  --color-surface-light: var(--color-off-white);

  --color-text-primary: var(--color-black);
  --color-text-on-dark: var(--color-off-white);
  --color-text-secondary: var(--color-charcoal);

  --color-border: var(--color-black);
  --color-accent: var(--color-orange);
  --color-error: var(--color-red);
}
```

## Palette usage rules

- Orange `#FF7A1A` is the principal identity color and may be used as a full-page background, hero background, preloader background, or interactive field.
- Near-black `#0A0A0A` is used for typography, borders, navbar structure, dark timeline panels, and primary UI elements.
- Off-white `#F7F3EC` is used for reading surfaces, image frames, cards, content panels, and high-contrast text on dark backgrounds.
- Charcoal `#242424` is used for secondary text and supporting details.
- Red `#D83A2E` is rare and functional. Use it only for small alerts, selected states, errors, active details, or intentional visual interruption.
- Do not introduce arbitrary extra brand colors.
- Do not use gradients.

## Contrast and readability

- Use near-black text over orange or off-white backgrounds.
- Use off-white text over near-black backgrounds.
- Do not use orange as body text over dark backgrounds.
- Do not use light gray for essential text.
- Validate text and UI contrast before shipping; WCAG contrast tools can test foreground/background pairings and report AA/AAA results. [14]
- Keep body copy large enough and readable; visual expression must not reduce legibility.

## Typography

### Typography principles

Typography is a major visual element. It should feel large, direct, editorial, and structured.

Use two font roles:

1. Display font
   - For large headlines, years, section labels, preloader statements, timeline titles, and navigation emphasis.
   - Use [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P).
   - Keep display sizes intentional: pixel type reads large, so prefer controlled scale over oversized blocks.

2. Body font
   - For paragraphs, project descriptions, captions, notes, and long-form reading.
   - Use [Nunito](https://fonts.google.com/specimen/Nunito).
   - Must remain clean and highly readable.
   - Use normal sentence case for body content.

### Type hierarchy

```css
:root {
  --font-display: "Press Start 2P", monospace;
  --font-body: Nunito, Arial, sans-serif;
  --font-pixel: "Press Start 2P", monospace;

  --text-hero: clamp(3.5rem, 8vw, 10rem);
  --text-display-xl: clamp(2.75rem, 5vw, 6rem);
  --text-display-lg: clamp(2rem, 3.5vw, 4rem);
  --text-title: clamp(1.5rem, 2vw, 2.5rem);
  --text-body-lg: 1.25rem;
  --text-body: 1rem;
  --text-meta: 0.75rem;
}
```

### Type rules

- Hero headings may be uppercase.
- Navigation, labels, years, and metadata may be uppercase.
- Body copy should not be all caps.
- Use short line lengths for larger copy.
- Let large typography occupy substantial space.
- Do not use overly polished marketing language simply because the typography is prominent.

## Layout and grid

The visual system is structured, asymmetric, and grid-led.

### Grid rules

- Use a visible or implied column grid.
- Use strong vertical dividers and horizontal separators.
- Prefer uneven editorial compositions over centered, symmetrical card layouts.
- Create hierarchy through scale, empty space, typography, contrast, and grid position.
- Use generous negative space around the hero and important timeline moments.
- Maintain a consistent outer gutter.

```css
:root {
  --page-gutter-mobile: 1rem;
  --page-gutter-tablet: 2rem;
  --page-gutter-desktop: 3rem;

  --grid-gap: 1px;
  --border-width: 1px;
  --border-strong: 2px;
}
```

### Responsive behavior

- Desktop can use multi-column editorial layouts.
- Tablet should simplify layouts while retaining strong typography and dividers.
- Mobile must prioritize readable vertical flow.
- Do not force desktop horizontal scrolling patterns onto mobile.
- Timeline interactions must have a usable mobile equivalent.

## Surfaces and components

### Corners

- Prefer sharp corners.
- Default border radius is `0`.
- If a slight radius is needed for an image or special panel, keep it restrained: maximum `8px`.
- Do not use pill-shaped UI elements unless a content-specific reason exists.

```css
:root {
  --radius-none: 0;
  --radius-subtle: 6px;
  --radius-panel: 10px;
}
```

### Borders

- Use black or off-white borders, according to the background.
- Borders are structural, not ornamental.
- Black lines may define sections, timeline rails, navbars, image frames, and cards.
- Avoid soft shadows. If separation is required, use hard offsets or border contrast instead.

### Cards

Cards should not look like generic dashboard components.

Use cards for:
- project previews;
- timeline event details;
- archive fragments;
- notes;
- visual content.

Card characteristics:
- sharp or subtly rounded corners;
- strong border;
- solid background;
- meaningful content hierarchy;
- restrained hover states;
- no glassmorphism;
- no excessive shadows;
- no icon-first generic layout.

### Buttons and links

- Buttons should feel like physical, graphic interface elements.
- Use solid fills, borders, sharp corners, and concise labels.
- Hover behavior should be high contrast and immediate.
- Use underlines, arrows, labels, or directional movement for text links.
- Avoid rounded gradient buttons and generic “Get Started” language.

Example labels:
- `OPEN PROJECT`
- `VIEW ARCHIVE`
- `READ NOTE`
- `GO TO TIMELINE`
- `BACK TO INDEX`

## Avatar system

The pixel-art avatar is a core brand asset.

### Asset rules

- Use the supplied avatar artwork as the source of truth.
- Preserve its recognizable silhouette, blocky pixel geometry, pose, and core proportions.
- Use the silhouette treatment when the design needs a simplified version.
- Do not regenerate, reinterpret, redraw, or replace the avatar with a different cartoon mascot.
- Do not use Disney logos, Disney branding, character names, or unrelated copyrighted artwork in UI copy or icons.

### Avatar usage

The avatar can appear:
- in the navbar / site mark;
- within the hero;
- in the preloader;
- as a timeline marker;
- as an image block;
- as an easter egg or subtle interactive detail.

The avatar should not:
- appear inside every card;
- replace normal interface icons;
- obstruct readable content;
- be animated constantly;
- make the overall interface feel like a game UI.

## Motion and interaction

Motion must support rhythm, discovery, hierarchy, and orientation.

### Motion principles

- Keep motion intentional and restrained.
- Use opacity, translate, clip-path, scale, and controlled width/height expansion.
- Prefer short, direct transitions.
- Avoid bouncy, elastic, floating, or overly smooth SaaS-style animation.
- Avoid auto-playing visual noise.
- The interactive timeline is the primary motion-rich element.

### Timing tokens

```css
:root {
  --duration-fast: 120ms;
  --duration-base: 220ms;
  --duration-slow: 500ms;

  --ease-standard: cubic-bezier(0.2, 0.65, 0.3, 0.9);
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
}
```

### Interaction states

- Hover should reveal hierarchy, not just change colors randomly.
- Links may shift by a few pixels, invert colors, underline, or reveal an arrow.
- Timeline items may expand or reveal additional context.
- Avoid interactions that hide essential information exclusively behind hover; touch users must access it.
- Respect `prefers-reduced-motion`.
- The preloader must be skippable or fast, and should not repeat on every route navigation.

## Preloader

The portfolio can include a short preloader before the hero appears.

Requirements:
- Use the palette and avatar system.
- Keep it short and purposeful.
- Do not block access for an extended time.
- Provide an accessible skip option where appropriate.
- Use session-based state so it does not replay unnecessarily.
- The preloader must gracefully degrade if JavaScript is disabled or motion is reduced.

## Timeline

The timeline is the primary interactive storytelling system.

Design requirements:
- It must clearly represent chronology without looking like a standard CV.
- Timeline moments can include work, projects, experiments, learning, shifts in direction, and unfinished work.
- Use years, labels, images, excerpts, project cards, and expandable detail sparingly.
- The current active period should be visually clear.
- The timeline must remain navigable through scrolling and direct links.
- Each moment must be reachable and readable on desktop and mobile.
- Do not make the visitor “play a game” to access basic content.

## Navigation

Use a persistent and practical navbar.

Suggested information architecture:
- Story
- Projects
- Notes
- About / Index
- Menu or Contact

Navbar behavior:
- Must remain legible against each background.
- May invert colors based on the active section.
- Should use concise labels.
- Must not look like a conventional corporate header.
- Must provide direct access to content outside the interactive timeline.

## Icons

- Prefer text labels and simple geometric marks.
- Use the avatar mark only where it serves identity.
- Avoid generic outline icon libraries as the primary visual language.
- If icons are necessary, use consistent stroke widths and simple shapes.

## Images

- Use high-contrast framing.
- Use off-white image containers against orange or black.
- Prefer original imagery, project screenshots, reference objects, documentation fragments, and avatar-related visual assets.
- Avoid generic stock photography.
- Avoid heavily rounded image frames.
- Avoid decorative gradients and overly soft effects.

## Accessibility and quality

- Keyboard navigation must work for navbar, timeline controls, links, buttons, and expandable sections.
- Every interactive element needs a clear focus state.
- Use semantic HTML.
- Provide `alt` text for meaningful images.
- Decorative assets should use empty alt text.
- Keep animation optional and respect reduced-motion preferences.
- Do not rely only on color to communicate an active, selected, or error state.
- Preserve adequate text contrast and test the selected color pairs. [14]

## Do not do

Do not introduce:

- Gradients.
- Glassmorphism.
- Generic white SaaS cards.
- Excessive rounded corners.
- Neon cyberpunk visual effects.
- Multiple unplanned accent colors.
- Generic stock icons.
- Skill progress bars.
- Technology-logo walls.
- Generic “services” sections.
- Fake testimonials.
- Excessive parallax.
- Endless animated backgrounds.
- Giant decorative text that harms reading.
- Corporate marketing language.

## Implementation principle

When uncertain, choose the option that is:

1. More personal.
2. More structurally clear.
3. More graphic.
4. More restrained.
5. More faithful to the palette and avatar.
6. Less similar to a conventional portfolio template.