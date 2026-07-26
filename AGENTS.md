# AGENTS.md — AI Agent Guidance & Repository Handbook

This document provides operational instructions for AI coding agents (Antigravity, Cursor, Claude Code, Codex) working on **`gitcanvas`**.

---

## 1. Project Overview & Mission

**`gitcanvas`** is an enterprise visual site builder and Pull Request engine designed for multi-department organizations (Finance, Marketing, HR, Admin). It wraps raw GrapesJS inside a human-friendly visual editor shell with real-time DOM-to-Git line diffing and automated GitHub PR submission workflows.

### Core Tech Stack:
- **Frontend Logic**: Pure Vanilla JavaScript (`app.js`)
- **Design System**: Vanilla CSS3 (`styles.css`) using Obsidian Dark theme tokens (`#131314` studio background, `#1e1f20` surface, `#7cacff` Google Blue highlights)
- **Visual Engine**: GrapesJS Core (`https://unpkg.com/grapesjs`)
- **Typography & Icons**: Inter Font & Inline Vector SVG Icons (Lucide / Heroicons standard — zero text emojis allowed)

---

## 2. Local Setup & Execution Commands

To run and preview the website locally:

```bash
# Option A: Built-in Python HTTP Server (Recommended)
python3 -m http.server 8085

# Option B: Node http-server
npx http-server -p 8085
```

Open `http://localhost:8085` in a browser to inspect the application.

---

## 3. Architecture & File Structure

```
resilient-chandrasekhar/
├── index.html        # HTML structure, Google M3 SSO modal, 2-tier header, 5-panel drawer
├── styles.css        # Obsidian dark design system, floating contextual toolbar, Google M3 card
├── app.js            # StudioApp JS class, GrapesJS init, department permissions, live Git diff
├── AGENTS.md         # AI Agent operational handbook (this file)
└── README.md         # Public repository documentation
```

---

## 4. Key Architectural Patterns & Rules

### A. Icon & Emoji Policy
- **Strict Constraint**: Do NOT use text emojis (`😀`, `💼`, `🚀`) anywhere in the code or UI.
- Always use inline vector SVG icons (`<svg viewBox="0 0 24 24"...>`).

### B. Department SSO & Page Permissions
- **Finance (`Jane Smith`)**: Access to `finance_q3_report.html`.
- **Marketing (`Carlos Mendez`)**: Access to `marketing_launch.html`.
- **HR (`Sarah Jenkins`)**: Access to `hr_directory.html`.
- **Admin (`Alex Rivera`)**: Access to all department pages and developer tools.

### C. GrapesJS Integration & 5-Panel Drawer
- The right sidebar drawer (`#componentDrawer`) exposes 5 distinct tabs:
  1. `Add`: Component block catalog (`insertWixElement`).
  2. `Style`: Typography, background, border, spacing controls (`#gjs-styles-custom`).
  3. `Media`: Stock image picker library (`applyMediaAsset`).
  4. `Links`: Link destination URLs (`href`), open targets, image `alt` tags (`saveTraitsToSelected`).
  5. `Tree`: Live DOM section outliner (`renderStructureTree`).

### D. Real-Time Git Diff Engine
- Every edit in GrapesJS triggers `syncFromGrapesJS()`, which calculates a line-by-line diff (`updateRealtimeDiff()`) comparing the baseline HTML with the modified canvas DOM.

---

## 5. Shipping Changes to GitHub

To commit and push updates to GitHub:

```bash
# Stage all changes
git add index.html styles.css app.js AGENTS.md README.md

# Create a clean commit
git commit -m "feat(gitcanvas): Upgrade Google M3 Account Selector & add 5-panel visual editor drawer"

# Push to GitHub main branch
git push origin main
```
