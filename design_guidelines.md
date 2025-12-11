# Community Health Project Website - Design Guidelines

## Design Approach
**System-Based Approach**: Clean, academic-focused design inspired by Material Design principles, prioritizing readability, accessibility, and professional credibility for health-related content presentation.

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (headings, navigation, UI elements)
- Secondary: Georgia or Merriweather (body text for enhanced readability)

**Type Scale**:
- Page Titles: text-4xl md:text-5xl font-bold
- Section Headings: text-2xl md:text-3xl font-semibold
- Subsection Headings: text-xl font-semibold
- Body Text: text-base md:text-lg leading-relaxed
- Navigation: text-sm font-medium uppercase tracking-wide

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units: 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Content spacing: space-y-8 to space-y-12
- Component margins: mb-6, mb-8, mb-12

**Grid Structure**:
- Main container: max-w-6xl mx-auto px-6
- Content width: max-w-4xl for text-heavy sections (optimal reading)
- Two-column layouts where appropriate: grid md:grid-cols-2 gap-8

## Component Library

**Navigation**:
- Fixed header with horizontal navigation on desktop
- Hamburger menu for mobile
- Clean separator between nav items
- Active page indicator

**Content Cards**:
- Outlined cards for grouping related information (needs, assets, stakeholders)
- Shadow: shadow-sm with subtle border
- Padding: p-6 md:p-8
- Lists within cards for structured data

**Section Containers**:
- Alternating full-width sections for visual rhythm
- Clear visual separation between major content areas
- Consistent vertical spacing

**Lists & Information Display**:
- Bulleted lists for needs/assets
- Numbered lists for policy recommendations
- Definition-style layouts for key terms
- Table format for pros/cons comparisons

**Call-to-Action Elements**:
- Minimal use - primarily for navigation
- Standard button styling without special effects

## Page-Specific Layouts

**Home Page**:
- Hero section (60vh) with compelling community image overlay
- Brief welcome text with semi-transparent panel for readability
- Quick overview cards (3-column grid on desktop) highlighting key project aspects

**Content Pages (2-5)**:
- Consistent header with page title
- Clear section divisions using headings and spacing
- Mix of paragraph text and structured lists
- Side-by-side comparisons for policy analysis

## Images

**Hero Image**: 
- Home page: Community-focused image (people gathering, neighborhood scene, or health-related activity)
- Placement: Full-width hero section with text overlay panel

**Supporting Images**:
- Optional: 1-2 relevant images per content page to break up text density
- Placement: Inline with content or as section backgrounds (muted)
- Style: Professional, community-focused photography

## Accessibility & Polish

- Semantic HTML hierarchy (h1, h2, h3 in proper order)
- High contrast text for all content
- Consistent link styling with underline
- Generous line-height (leading-relaxed to leading-loose) for body text
- Focus states on all interactive elements
- Skip navigation link

## Animations
None - keep the interface stable and professional for academic context.

**Overall Aesthetic**: Clean, trustworthy, and academic. Prioritize content clarity over visual flourish. The design should support the serious nature of community health work while remaining approachable and well-organized.