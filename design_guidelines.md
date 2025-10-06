# QR Code Generator AI - Design Guidelines

## Design Approach: Hybrid System

**Selected Framework:** Material Design 3 foundation with creative customization inspired by Canva and Figma for editor sections

**Justification:** This QR generator requires both precision utility (analytics, settings) and creative freedom (AI art, customization). Material Design provides robust patterns for data-heavy interfaces while allowing visual creativity in generation tools.

**Key Design Principles:**
- **Contextual Duality:** Professional/clean for analytics, vibrant/creative for generation
- **Progressive Disclosure:** Complex features revealed progressively to avoid overwhelm
- **Visual Feedback:** Instant preview updates for all customization changes
- **Spatial Clarity:** Clear zones for input, preview, and output

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- **Light Mode Primary:** 263 70% 50% (Deep purple-blue for brand identity)
- **Light Mode Background:** 0 0% 100% (Pure white)
- **Light Mode Surface:** 220 14% 96% (Subtle gray for cards)

- **Dark Mode Primary:** 263 60% 65% (Lighter purple-blue)
- **Dark Mode Background:** 222 47% 11% (Deep slate)
- **Dark Mode Surface:** 217 33% 17% (Elevated slate)

**Accent Colors:**
- **Success (QR Valid):** 142 76% 36% (Green)
- **AI Feature:** 280 65% 60% (Purple-magenta for AI sections)
- **Warning:** 38 92% 50% (Amber for limits/alerts)
- **Analytics:** 199 89% 48% (Cyan for data viz)

**Semantic Colors:**
- Text Primary: 220 13% 13% (light) / 210 20% 98% (dark)
- Text Secondary: 220 9% 46% (light) / 217 11% 65% (dark)
- Border: 220 13% 91% (light) / 217 19% 27% (dark)

### B. Typography

**Font Families:**
- **Primary:** Inter (via Google Fonts) - UI text, body, forms
- **Display:** Space Grotesk (via Google Fonts) - Headlines, feature callouts
- **Mono:** JetBrains Mono - QR data, code snippets, analytics numbers

**Type Scale:**
- **Hero/Display:** text-6xl (60px) font-bold tracking-tight
- **H1:** text-4xl (36px) font-bold
- **H2:** text-3xl (30px) font-semibold
- **H3:** text-2xl (24px) font-semibold
- **H4:** text-xl (20px) font-medium
- **Body Large:** text-lg (18px) font-normal
- **Body:** text-base (16px) font-normal
- **Small:** text-sm (14px) font-normal
- **Caption:** text-xs (12px) font-medium

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 1, 2, 3, 4, 6, 8, 12, 16 for consistent rhythm
- **Micro spacing:** p-1, gap-2 (buttons, inline elements)
- **Component spacing:** p-4, p-6 (cards, sections)
- **Section spacing:** py-12, py-16 (major layout divisions)
- **Large gaps:** gap-8, gap-12 (grid layouts, feature sections)

**Grid System:**
- Container: max-w-7xl mx-auto
- Editor workspace: 60/40 split (controls/preview) on desktop
- Dashboard: 3-column grid for stat cards (grid-cols-1 md:grid-cols-3)
- Template gallery: 4-column grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4)

**Responsive Breakpoints:**
- Mobile: < 640px (single column, stacked layout)
- Tablet: 640px - 1024px (2-column where appropriate)
- Desktop: > 1024px (full multi-column experience)

### D. Component Library

**Navigation:**
- **Top Navigation:** Sticky header with glass morphism effect (bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl)
- Logo + primary navigation links + user menu (right-aligned)
- Active state: border-b-2 border-primary with color transition
- Mobile: Hamburger menu with slide-in drawer

**Cards & Surfaces:**
- **Primary Cards:** rounded-2xl border shadow-sm with hover:shadow-lg transition
- **Feature Cards:** p-6 with icon (size-12), title (text-xl), description (text-sm text-gray-600)
- **Analytics Cards:** Highlighted data point (text-4xl font-bold) above label (text-sm uppercase tracking-wide)
- **Elevation:** Use shadow-sm (default), shadow-md (hover), shadow-lg (active/important)

**Forms & Inputs:**
- **Text Inputs:** h-12 rounded-lg border-2 px-4 with focus:border-primary focus:ring-4 focus:ring-primary/10
- **Dark Mode Inputs:** bg-slate-800 border-slate-700 text-white
- **Labels:** text-sm font-medium mb-2 above inputs
- **Dropdowns:** Same styling as inputs with chevron icon
- **Color Picker:** Custom component with swatch preview + hex input
- **File Upload:** Dashed border dropzone with drag-over state (border-primary bg-primary/5)

**Buttons:**
- **Primary:** bg-primary text-white rounded-lg px-6 py-3 font-medium hover:bg-primary/90
- **Secondary:** bg-white dark:bg-slate-800 border-2 rounded-lg px-6 py-3 hover:bg-gray-50
- **Outline on Images:** bg-white/20 backdrop-blur-md border-white/40 text-white (NO hover states - component handles this)
- **Icon Buttons:** size-10 rounded-lg with icon centered
- **Sizes:** Default (h-12), Small (h-10 text-sm), Large (h-14 text-lg)

**QR Preview Area:**
- **Canvas:** Central preview with 1:1 aspect ratio, rounded-2xl border-4 border-dashed border-gray-300
- **Background:** Checkered pattern for transparency visibility
- **Controls:** Floating toolbar with zoom, download, share actions
- **Scan Simulator:** Animated scan line overlay with mobile frame mockup

**AI Art Generator Panel:**
- **Prompt Input:** Large textarea (h-32) with character count
- **Style Presets:** Grid of preview cards (rounded-xl overflow-hidden) showing style examples
- **Generate Button:** Prominent with loading animation (spinning icon)
- **Results Gallery:** Masonry grid layout for variations

**Analytics Dashboard:**
- **Time Series Charts:** Line/area charts with gradient fills and grid lines
- **Geo Map:** World map heat visualization for scan locations
- **Device Breakdown:** Donut chart with legend
- **Metric Cards:** Large numbers with trend indicators (up/down arrows with color)
- **Data Table:** Striped rows (odd:bg-gray-50 dark:odd:bg-slate-800/50) with sortable headers

**Template Library:**
- **Template Cards:** Thumbnail preview (aspect-video) + title + category tag
- **Hover Effect:** Scale transform (hover:scale-105) with shadow increase
- **Filtering:** Pill-shaped category buttons with active state
- **Search:** Prominent search bar with icon (magnifying glass)

**Modals & Overlays:**
- **Modal:** max-w-2xl rounded-2xl p-8 with backdrop (bg-black/50 backdrop-blur-sm)
- **Toast Notifications:** Bottom-right positioned, slide-in animation, auto-dismiss
- **Tooltips:** Small rounded-lg with arrow, positioned contextually

### E. Animations

**Interaction Animations (Minimal Use):**
- **Transitions:** transition-all duration-200 for hover states
- **QR Generation:** Fade-in animation when QR appears (animate-fadeIn)
- **Loading States:** Spinner animation for async operations
- **Success Actions:** Subtle scale pulse (animate-pulse-once) on download/save

**NO Animations:**
- Page transitions
- Scroll-triggered effects
- Parallax
- Background animations

## Images

**Hero Section:**
- **Large Hero Image:** YES - Full-width hero with abstract QR code visualization (geometric patterns, dots, gradient overlay)
- **Image Description:** Modern 3D rendered QR code with holographic effects, floating design elements, purple-blue gradient background
- **Placement:** Top of landing page, h-[600px] with content overlay (text-white with backdrop-blur button)

**Feature Sections:**
- **AI Art Examples:** Gallery showing AI-generated QR codes in various artistic styles
- **Dashboard Preview:** Screenshot of analytics dashboard with blurred data
- **Template Showcase:** Grid of QR design templates with real previews

**Icons:** Use Heroicons exclusively via CDN for consistent iconography

## Page-Specific Guidelines

**Landing Page:**
- Hero with large background image + centered CTA
- Features section: 3-column grid with icon-title-description cards
- AI Art showcase: Full-width gallery with infinite scroll feel
- Pricing: 3-column comparison table with highlighted "Popular" tier
- Footer: Multi-column with newsletter signup, links, social icons

**Generator Interface:**
- Split layout: Left sidebar (inputs/customization) + Right canvas (live preview)
- Tabbed sections for Input Type, Customization, AI Art, Advanced Settings
- Sticky preview panel on scroll
- Bottom action bar with Download/Save/Share buttons

**Analytics Dashboard:**
- Top metrics row: 4 stat cards with large numbers
- Main content: 2-column grid (chart + map) then full-width table
- Date range picker in top-right
- Export buttons in header

**Template Gallery:**
- Masonry grid layout for varied template sizes
- Infinite scroll loading
- Quick preview on hover with "Use Template" overlay

This design creates a professional, feature-rich QR generator that feels both powerful and approachable, with clear visual distinction between utility and creative sections.