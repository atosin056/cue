<div align="center">

# Cue

**Never miss a deadline buried in a WhatsApp group again.**

An Android app that reads your course group chats, pulls out the deadlines, announcements and venue changes that matter, and keeps your semester organised.

`React Native` · `Expo Router` · `TypeScript` · `SQLite` · `Gemini`

</div>

> **Status:** 🚧 In active development. The UI is being built first against hardcoded data. The WhatsApp listener, database and AI layer come next.

---

## The problem

Course WhatsApp groups are where the important stuff happens: assignment deadlines, test dates, "class has moved to LT2", lecturer announcements. They're also noisy, with hundreds of messages a day. The one message you needed is always buried under 200 others.

## What Cue does

### 1. Chat filter

- Listens to WhatsApp notifications from the groups you choose
- Extracts **deadlines**, **announcements** and **venue changes**
- Shows them in one clean feed instead of a wall of chat
- Sends uncertain messages to a **Needs review** list so nothing is silently dropped

### 2. Study buddy

- **Timetable** with reminders before each class
- **Venue-change detection**: when a group says a class has moved, Cue offers to update your timetable
- **GPA / CGPA planner**: log semesters and courses, see your GPA, and work out what you need to hit a target CGPA

## How the filtering works

Messages go through layers, cheapest first:

```
WhatsApp notification
        │
        ▼
  Regex / keyword rules ──── clear match ───► save as item
        │
     uncertain
        │
        ▼
   Gemini (AI fallback) ───► save item  or  discard
        │
   low confidence
        ▼
   "Needs review"
```

Most messages are handled on-device by the rules. The AI is only used when the rules can't decide.

## Privacy

Cue needs notification access to read group messages, so this matters:

- Only the groups **you** pick are watched
- Data is stored locally on your device (SQLite)
- Only messages the rules can't classify are sent to Gemini
- Cloud backup is optional

> Update this section to match exactly what the final build does before you publish.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React Native with Expo |
| Routing | Expo Router (file-based) |
| Language | TypeScript (strict) |
| State | Zustand |
| Local storage | SQLite (`expo-sqlite`), AsyncStorage for small flags |
| Forms | React Hook Form + Zod |
| Dates | date-fns |
| AI fallback | Google Gemini |
| Font | Poppins |

## Project structure

```
cue/
├── app/                      # Expo Router: every file here is a route
│   ├── _layout.tsx           # Root layout: fonts, splash, onboarding redirect
│   ├── index.tsx             # Animated logo splash
│   ├── (onboarding)/         # Welcome, permission, pick groups
│   ├── (tabs)/               # Home, Timetable, GPA, Groups, Settings
│   ├── item/[id].tsx         # Item detail
│   └── review.tsx            # Needs-review list
├── src/
│   ├── components/           # Shared UI pieces (CueLogo, cards, ...)
│   ├── data/                 # Repos (feedRepo, ...): the only place that touches storage
│   ├── mock/                 # Hardcoded data for the frontend-first phase
│   ├── store/                # Zustand stores
│   └── types/                # Shared types: FeedItem, ClassEntry, Semester
└── assets/
```

### The data layer

Screens never import mock data directly. They call repos:

```ts
const items = await feedRepo.getAll();
```

Right now a repo returns hardcoded data. When SQLite is ready, only the repo files change and every screen keeps working.

## Getting started

### Prerequisites

- Node.js 18+
- An Android phone or emulator
- [Expo Go](https://expo.dev/go) for the frontend phase

### Run it

```bash
git clone https://github.com/<your-username>/cue.git
cd cue
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` to open an Android emulator.

### Dev builds

Reading WhatsApp notifications and using SQLite need native code, which Expo Go can't run. When you reach those parts you'll need a development build:

```bash
npx expo prebuild
npx expo run:android
```

or use EAS:

```bash
eas build --profile development --platform android
```

### Environment variables

Create a `.env` file (never commit it):

```
EXPO_PUBLIC_API_URL=
GEMINI_API_KEY=
```

> Don't ship a Gemini key inside the app. Call Gemini through your own backend and keep the key on the server.

## Roadmap

- [x] Project setup, TypeScript, Expo Router
- [x] Animated logo
- [ ] All screens built with hardcoded data
- [ ] Onboarding and permission flow
- [ ] Home feed with filters (All / Deadlines / Announcements / Venue changes)
- [ ] Timetable and class reminders
- [ ] GPA / CGPA planner with target mode
- [ ] Groups and filter settings
- [ ] Local database (SQLite)
- [ ] WhatsApp notification listener
- [ ] Regex extraction layer
- [ ] Gemini fallback for uncertain messages
- [ ] Needs-review flow
- [ ] Venue-change detection and timetable update
- [ ] Cloud backup and restore
- [ ] Release build


Run the formatter before you commit so PRs don't fill up with fake diffs.

<div align="center">
Built at the University of Lagos, for students who are tired of scrolling.
</div>"# cue" 
