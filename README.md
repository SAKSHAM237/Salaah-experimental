<div align="center">

# Salaah — Experimental Web Platform (`Salaah-experimental`)

**Experimental React + Sanity CMS frontend for Salaah (The Mentor Community at ABES Engineering College), featuring a custom canvas + Web Audio intro engine.**

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.4-CA4245?logo=reactrouter&logoColor=white)
![Sanity CMS](https://img.shields.io/badge/Sanity-v3-F03E2F?logo=sanity&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-7.6-0055FF?logo=framer&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-5.10-007FFF?logo=mui&logoColor=white)
![Node](https://img.shields.io/badge/Node-22.x-339933?logo=nodedotjs&logoColor=white)

[**Live Preview on Vercel**](https://salaah-experimental.vercel.app) · [GitHub](https://github.com/SAKSHAM237)

</div>

---

## Overview

**Salaah** is a student–alumni mentorship and placement-guidance platform built for students at **ABES Engineering College**. This repository (`Salaah-experimental`) is an active experimental build of the platform that pairs the multi-route React 18 frontend and embedded **Sanity v3 Studio** (`salaah-sanity/`) with a bespoke **canvas and Web Audio API intro engine** (`SalaahIntro`).

---

## Experimental Highlights & Features

### Custom Canvas & Web Audio Intro (`src/intro/salaah-intro/`)
- Replaces the legacy loader with [`SalaahIntro.jsx`](src/intro/salaah-intro/SalaahIntro.jsx) and [`salaah-intro.js`](src/intro/salaah-intro/salaah-intro.js).
- **Vector-Tracked Canvas Animation:** Renders the ABES shield contour with an additive warm-yellow glow beam, a time-field ink reveal mask, diagonal shield gloss sweep, and tagline fade-in scaled cleanly to device pixel ratio (with reduced-motion support).
- **Synchronized Web Audio Delay Tail:** Creates an `AudioContext` low-passed dual feedback-delay network (`setupAudioTail`) locked to the `24 fps` animation timeline (`endFrame: 210` on `/`, `156` on sub-routes), fading out smoothly on completion.
- **Scroll Restoration Safeguard:** Locks viewport scrolling during intro playback and enforces `window.history.scrollRestoration = 'manual'` in [`src/App.js`](src/App.js) to prevent post-intro scroll jumps.

### Application Routes (`src/App.js`)
| Route | Component / View | Purpose |
| --- | --- | --- |
| `/` | `Home` | Landing page: Hero, About, Team preview, GlassCards, Benefits, Info, CTA, Footer |
| `/team` | `Team` | Community leadership, board, heads, leads, executives, and mentors |
| `/opportunities` | `Opportunity` | Career tracks hub across Corporate, Defence, HR, Startup, and Cultural domains |
| `/company/:slug`, `/defence/:slug`, `/hr/:slug`, `/startup/:slug`, `/culture/:slug` | `SinglePost` | Dynamic track articles & linked alumni mentors fetched from Sanity |
| `/hackathon`, `/hackathon/:id` | `Hackathon`, `Hackathon_Page` | HackWithSalaah & external hackathon showcase + detail pages |
| `/events` | `Events` | Interactive event timeline |
| `/updates` | `Updates` | Regular community updates feed powered by Sanity |
| `/gallery` | `MasonryGallery` | Community event photo gallery |
| `/faq` | `Faq` | Frequently asked questions |
| `/contact` | `ContactUs` | Contact form & newsletter integrated with `@emailjs/browser` |

### Sanity v3 Content Studio (`salaah-sanity/`)
- Connects via [`src/client.js`](src/client.js) (`projectId: "l2m71ycp"`, `dataset: "production"`).
- Defines schemas in `salaah-sanity/schemas/`: `post`, `author`, `category`, `blockContent`, `mentors`, and `regularUpdates`.

---

## Project Structure

```text
Salaah-experimental/
├── public/                     # Static CRA entry HTML, manifest, robots.txt
├── salaah-sanity/              # Embedded Sanity v3 Studio workspace
│   ├── schemas/                # post, author, category, blockContent, mentors, regularUpdates
│   ├── sanity.config.js
│   └── package.json
├── src/
│   ├── assets/                 # Logos, hackathon banners, fonts (NeueMachina), team photos
│   ├── components/             # Hero, Navbar, Footer, Team, Updates, hackathon/*, etc.
│   ├── intro/
│   │   ├── salaah-intro-preview.html
│   │   └── salaah-intro/       # SalaahIntro.jsx, canvas/audio engine & intro MP3
│   ├── pages/                  # Home, Team, Opportunity, Events, Gallery, SinglePost, etc.
│   ├── styles/                 # Component/page CSS & SCSS stylesheets
│   ├── App.js                  # Root intro overlay + React Router v6 route table
│   └── client.js               # Sanity client configuration
└── package.json                # React 18 frontend manifest (Node 22.x)
```

---

## Getting Started

### Prerequisites
- **Node.js `22.x`** (specified in `package.json` `engines`)

### Run the React Frontend

```bash
npm install
npm start
```

| Script | Description |
| --- | --- |
| `npm start` | Start Create React App dev server (`http://localhost:3000`) |
| `npm run build` | Build production static bundle into `build/` |
| `npm test` | Run Jest / React Testing Library test runner |

### Run the Sanity Studio

```bash
cd salaah-sanity
npm install
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start local Sanity Studio v3 dev server |
| `npm run build` | Build static Sanity Studio bundle |
| `npm run deploy` | Deploy Sanity Studio to Sanity hosting |
| `npm run deploy-graphql` | Deploy GraphQL API schema for the Sanity dataset |
