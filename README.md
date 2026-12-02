# Gunasekhar Donkana — 3D Obsidian Cybernetic AI Engineer Portfolio

[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite 6](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Three.js](https://img.shields.io/badge/Three.js-0.170-black?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org)

An engineering portfolio built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS**, and a lazy-loaded **Three.js WebGL 3D neural core** (`React.lazy` + `Suspense`), styled with an Obsidian Velvet, Glacier Cyan, Royal Sapphire, and Champagne Platinum design system.

---

## Core Features & Architecture

- **Lazy-Loaded Interactive 3D WebGL Hero Stage:** Built with Three.js (`ThreeScene.tsx`) featuring a faceted icosahedron core, dual Glacier Cyan and Champagne orbital rings, a 420-particle field, `ResizeObserver`, WebGL disposal, and `prefers-reduced-motion` support.
- **Single Source of Truth (`src/data/portfolioData.ts`):** All 31 projects (synced with [`github.com/gunasekhar-7`](https://github.com/gunasekhar-7)), skills, metrics, timeline, certifications, and links live in one typed module.
- **Featured Flagship Systems (default view, with `All (31)`, category tabs & live search):**
  - **RAG Enterprise Knowledge Assistant:** Multi-tenant Hybrid RAG (`pgvector` + PostgreSQL FTS + RRF + FlashRank cross-encoder reranking, 295 test functions).
  - **HRMS Enterprise Platform:** Multi-tenant Modular Monolith for Indian statutory payroll compliance (`pgvector` biometrics, `AES-256-GCM`, 141 automated tests).
  - **STAIR: Structure-Aware Retriever & RAG Benchmark:** Vectorless ToC navigation & LeafTrie constrained decoding (100% Hit@1 vs. 60% BM25, 0.00% section hallucination).
  - **Tool-Calling Order Support Agent:** LangGraph StateGraph with durable `interrupt()` HITL approval and `SELECT FOR UPDATE` idempotency (100% `pass^3`).
  - **Aletheia: Explainable AI & Model Governance:** SHA-256 model registry, strict SHAP additivity gate (`<= 1e-6`), and outcome calibration ledger (119 tests).
  - **FRAUD-SHIELD RT:** Chronological IEEE-CIS LightGBM fraud scoring with causal velocity features and TreeSHAP (`0.5498` PR-AUC, `0.9030` ROC-AUC).
- **Accessible Interactive Modals & CLI:**
  - `ProjectModal` with `Escape`/backdrop dismissal, architectural spec, highlights, and direct GitHub links.
  - `ResumeModal` with `@media print` A4 light-paper PDF formatting (`Print / Save PDF`).
  - `TerminalDrawer` interactive CLI (`help`, `projects`, `skills`, `metrics`, `whoami`, `contact`, `clear`, `exit`).

---

## Customizing Your Portfolio

All content is decoupled into `src/data/portfolioData.ts`. Update:
- `personal` (`github`, `linkedin`, `email`, `phone`, `bioShort`, `bioLong`)
- `projects` (set `featured: true` to surface items in the default **Featured** view)
- `timeline`, `skills`, and `certifications`

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Outputs a chunk-split production bundle in `dist/` (with `three-vendor` loaded lazily).

---

## Design Tokens (Obsidian Velvet Luxury)

Defined in `src/index.css` (`:root`) and mapped in `tailwind.config.js`:
- **Surfaces:** `#07080d` (`surface-base`), `#0c0e16` (`surface-raised`), `#0f121b`–`#22283a`
- **Glacier Cyan:** `#67d4ff`
- **Royal Sapphire:** `#4f7df3` / `#a6c1ff`
- **Champagne Platinum:** `#e3c898`
- **Typography:** `Space Grotesk` (Display), `Inter` (Body), `JetBrains Mono` (Telemetry & Badges)
