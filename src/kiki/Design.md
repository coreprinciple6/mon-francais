# Website Design Guide

## Color Palette
Light orange (peach) + iris + white. No dark mode.

### Color Tokens (defined in globals.css)
| Token | Hex | Usage |
| --- | --- | --- |
| cream | #FFFAF5 | Page background |
| peach-50 | #FFF7F0 | Light card backgrounds |
| peach-100 | #FFEDD5 | Borders, dividers |
| peach-200 | #FDDCB0 | Hover borders, input borders |
| peach-300 | #FDBA74 | Button borders (secondary) |
| peach-400 | #FB923C | Gradient accents |
| peach-500 | #F97316 | Primary orange (buttons, links, "next" nav) |
| iris-50 | #F5F3FF | Grammar rule backgrounds, light fills |
| iris-100 | #EDE9FE | Borders on grammar/exercise blocks |
| iris-200 | #DDD6FE | Hover states, focus rings |
| iris-300 | #C4B5FD | Active input borders |
| iris-400 | #A78BFA | Secondary accent |
| iris-500 | #8B5CF6 | Buttons (Check), tags, keywords |
| iris-600 | #7C3AED | Primary iris (buttons, bold text, nav links) |
| iris-700 | #6D28D9 | Button hover states |
| ink | #1E1B2E | Primary body text |
| ink-light | #6B6580 | Secondary text, labels |
| correct | #22C55E | Correct answer feedback |
| incorrect | #EF4444 | Wrong answer feedback |

## Typography
- **Font**: Inter (loaded via next/font/google)
- **No Times New Roman, no serif fonts**
- Body text: `text-ink` color
- Secondary text: `text-ink-light`
- French keywords in lessons: `text-iris-600 font-semibold` (rendered via bold markdown in content)

## Component Styling Patterns

### Cards
- `rounded-2xl` border radius
- `bg-white border border-peach-100`
- Hover: `hover:border-iris-300 hover:shadow-lg hover:shadow-iris-100/50`
- Shadow: `shadow-sm` for subtle depth

### Buttons
- Primary (iris): `bg-iris-600 text-white rounded-xl hover:bg-iris-700`
- Secondary (peach border): `border border-peach-300 text-peach-500 rounded-xl hover:bg-peach-50`
- Small (per-question): `text-xs px-3 py-1 rounded-lg`
- Gradient: `bg-gradient-to-r from-iris-600 to-peach-500 text-white rounded-xl`

### Grammar Rules
- Container: `bg-iris-50 rounded-2xl p-5 border border-iris-100`
- Labels: `font-bold text-iris-600`

### Vocabulary Tables
- Container: `bg-peach-50 rounded-2xl p-5 border border-peach-100`
- Grid: 2-column on desktop, 1-column on mobile
- Dividers: `border-b border-peach-100`

### Exercise Blocks
- Container: `rounded-2xl p-6 bg-white border border-peach-100 shadow-sm`
- Per-question backgrounds when checked: `bg-green-50` (correct), `bg-red-50` (wrong)
- Unchecked question options: `bg-white border-iris-100`
- Selected option: `bg-iris-100 border-iris-300`

### Inputs
- Focus: `focus:ring-2 focus:ring-iris-200 focus:border-iris-400`
- Border: `border-iris-100` or `border-peach-200`

### Navigation
- Back button: arrow SVG + "Back" text, `text-ink-light hover:text-iris-600`
- Previous link: iris color
- Next link: peach color
- Breadcrumbs: `text-ink-light` with peach `/` separators

### Dashboard
- Hero banner: `bg-gradient-to-br from-iris-500 via-iris-600 to-peach-400 text-white rounded-3xl`
- Stats cards inside hero: `bg-white/15 backdrop-blur rounded-xl`
- Chapter number badges: `bg-gradient-to-br from-iris-500 to-peach-400` circle with white text
- Progress bar: gradient from iris to peach

### Header
- Sticky: `sticky top-0 z-50`
- Glassmorphic: `bg-white/90 backdrop-blur-sm`
- Logo: "mon" in iris, "francais" in peach
- Border: `border-b border-peach-100`

## Layout
- Max width: `max-w-5xl` for dashboard, `max-w-3xl` for lesson pages
- Padding: `px-6 py-10`
- Section spacing: `mb-12` between lesson/exercises/summary sections
- Section headers: `text-xl font-bold text-ink mb-6 pb-2 border-b border-peach-100`

## Pronunciation UI

### Audio Button (`AudioButton.tsx`)
- Small circular button with speaker icon
- Default size: `w-6 h-6` (sm), or `w-7 h-7` (md)
- Idle state: `bg-iris-100 text-iris-500`
- Playing state: `bg-iris-500 text-white` (filled)
- Hover: `hover:bg-iris-200`
- Placed inline before the French text in vocab tables, example pairs, and grammar rules
- Uses Web Speech API (`window.speechSynthesis`) -- no external dependencies
- Gracefully hidden if browser doesn't support speech synthesis

### Phonetic Text
- Displayed below the French word/phrase
- Style: `text-xs text-iris-400`
- Indented to align with the text (not the audio button): `ml-8 mt-0.5`
- Format: simplified English phonetics, stressed syllable in CAPS
- Example: "luh vee-LAHZH" for "le village"

### Placement in Components
- **VocabularyTable**: audio button + French word on the left, English on right, pronunciation below
- **ExamplePair**: audio button + French text, English translation, pronunciation below
- **GrammarRule**: audio button + example in the example column, pronunciation below the example

## Things to NEVER do
- No emojis anywhere
- No dark mode colors or dark backgrounds
- No Times New Roman or serif fonts
- No disabled-only submit buttons -- always allow checking individual questions
- No duplicate options in multiple choice exercises
