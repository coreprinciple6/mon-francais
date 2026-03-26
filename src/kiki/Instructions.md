# Objective
Learning French to pass B1 level DELF french exam as an absolute beginner.
Book path: `/Users/ishratjahanananya/Kaaj/French/src/Complete_french_book.pdf`

## Reference Materials
- **Main textbook**: Complete French All-in-One (PDF)
- **Answer key**: Starts at page 622 of the book -- always verify exercise answers against this
- **Appendix**: The book has an appendix with useful reference info

## General Instructions
- Be precise and always give examples when explaining a new topic/concept
- Use the book as reference material -- parse the specific pages the user mentions
- Always verify exercise answers against the book's answer key (page 622+)

## Lesson Design Philosophy
- **Teach as an English speaker**: All lessons should be written as if an English-speaking teacher is explaining French to an English-speaking student
- **All French must have English translations** in lesson content (vocabulary tables, example sentences, grammar rules, explanations)
- **Exercises are the exception** -- no translations in exercises, that's the practice part
- When a chapter is too large for one 40-minute class, split it into multiple classes
- Each class page has 3 sections in order: **Lesson** -> **Exercises** -> **Summary**
- Make explanations fun and relatable -- use tricks, mnemonics, and connections to English where possible (e.g., circumflex replaces a missing "s" that English kept)

## Chapter/Class Structure
- Each chapter = one topic from the book
- If a chapter is dense, split into multiple classes (e.g., Chapter 1 "Articles" = 2 classes)
- Parse the book pages the user specifies to extract ALL content for the chapter
- Include all exercises from the book with correct answers from the answer key
- At the end of each class, include a "Generate More Practice" button that leads to additional exercises

## CRITICAL: Complete Content Rule
- **Every single piece of content from the book chapter must be included** -- no skipping
- This means: every vocabulary word, every example sentence, every grammar rule, every exercise, every explanation paragraph, every fun note
- After building a chapter, do a page-by-page audit against the book to verify nothing is missing
- If the book has 10 example sentences, the lesson must have 10 example sentences -- not 5 or 7
- If the book has 5 exercises, the lesson must have 5 exercises -- not 3 or 4
- Verify exercise answers against the answer key (page 622+)

## Website Structure
- Dashboard (homepage) with progress tracking per chapter
- Dynamic route: `/chapter/[chapterId]/[classId]` for each class
- Practice page: `/chapter/[chapterId]/[classId]/practice` for extra exercises
- Published on Vercel via terminal
- Progress stored in localStorage

## Exercise Requirements
- Every exercise must have per-question **Check** and **Reveal** buttons (not just a global submit)
- Also include **Check All** and **Reveal All Answers** buttons at the bottom
- Show immediate green/red feedback per question
- Wrong answers must show the correct answer
- Fill-in-blank exercises use dropdowns when options are a closed set
- Translation exercises use "reveal + self-grade" model (user writes, reveals model answer, grades themselves)
- Multiple choice options must all be distinct (no duplicates!)
- Add a back button on every page

### What maps to DELF A1 (Chapters 1-14 roughly)

| Chapter | DELF Level | Priority |
| --- | --- | --- |
| 1-4 Articles, Gender, Numbers | A1 | Essential |
| 5 Vocabulary | A1-A2 | Essential |
| 6-8 Building sentences, Questions | A1 | Essential |
| 10-12 Present tense verbs, etre/avoir | A1 | Essential |
| 13 Immediate future/past | A1-A2 | Essential |
| 14 Pronominal verbs | A2 | Useful |
| 15 Passe compose | A2 | Useful |
| 16 Imparfait | A2 | Useful |
| 21 Prepositions | A1-A2 | Useful |
| 26 Pronouns | A2 | Useful |
| 28-29 Adjectives, Adverbs | A1-A2 | Useful |
| 33-36 French in conversation | A2 | Very useful |

Chapters 17-20, 22-25, 27, 31-32, 37 cover **B1-B2 territory** -- conditional, subjunctive, passive voice, literary French

## Pronunciation
- Every French word/phrase in lessons must have BOTH:
  1. An **audio button** (speaker icon) using the Web Speech API (`window.speechSynthesis` with `lang: 'fr-FR'`, rate 0.85)
  2. A **phonetic transcription** in parentheses using simplified English phonetics (NOT IPA)
- Phonetic format: lowercase for unstressed syllables, UPPERCASE for stressed syllables
  - Examples: "le village" -> "luh vee-LAHZH", "bonjour" -> "bohn-ZHOOR", "merci" -> "mehr-SEE"
- Pronunciation appears on: VocabularyItems, ExamplePairs, GrammarRules
- Pronunciation does NOT appear on: exercise questions (that's practice)
- The AudioButton component is at `components/AudioButton.tsx` -- it uses the browser's built-in speech synthesis, no API keys needed
- Audio plays at 0.85x speed (slightly slower for learning)
- The `pronunciation` field is optional on data types -- add it to all new content

## Tech Stack
- Next.js App Router with TypeScript
- Tailwind CSS
- localStorage for progress
- Deployed on Vercel
- Project directory: `/Users/ishratjahanananya/Kaaj/French/src/french-app/`

## Local Development & Deployment
Always preview locally before deploying to production.

```bash
# Start dev server (hot reload)
cd /Users/ishratjahanananya/Kaaj/French/src/french-app
npm run dev
# Opens at http://localhost:3000

# Build to check for errors
npm run build

# Deploy to Vercel production
npx vercel --prod
```

- Run `npm run dev` after every change to preview locally at http://localhost:3000
- Run `npm run build` before deploying to catch TypeScript/build errors
- Only deploy with `npx vercel --prod` after the user has reviewed locally and approved
