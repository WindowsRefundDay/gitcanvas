# gitcanvas

> Enterprise Visual Site Builder & Automated Pull Request Engine

`gitcanvas` is an obsidian dark visual site builder designed for multi-department organizations (Finance, Marketing, HR, Admin). It bridges non-technical business teams and engineering workflows by embedding GrapesJS visual editing capabilities into a Wix-style interface with real-time DOM-to-Git line diffing and automated GitHub PR submissions.

---

## Key Features

- **Google Material 3 "Choose an Account" Portal**: Single Sign-On department login with role-based page permission enforcement.
- **Wix-Style Left Vertical Dock**: 1-click access to Add Elements, Style Customization, Media Picker, Link Settings, and Page Structure Tree.
- **5-Panel Visual Editor Drawer**:
  - **Add**: One-click drop-in catalog for KPI Stat Cards, Financial Tables, CFO Quotes, Headlines, and Bento Grid Cards.
  - **Style**: Typography, color palette, background, border, shadow, and spacing sectors.
  - **Media**: Enterprise stock media library with instant image asset swapping.
  - **Links**: Human-friendly trait attribute manager (`href`, `target`, `alt`).
  - **Tree**: Interactive page section outliner tree.
- **Floating Contextual Action Bar**: Horizontal pill toolbar attached to selected canvas elements (`Edit`, `Style`, `Change Image`, `Link`, `Duplicate`, `Delete`).
- **Real-Time Git Line Diff Engine**: Calculates live line-by-line code diffs (`+14 / -3 lines`) directly from visual canvas edits.
- **Automated GitHub Pull Request Generator**: Pre-fills PR titles, author credentials, target branches (`main`), and change summaries into GitHub PR #42.
- **Pure Vector SVG Iconography**: Clean Lucide / Heroicons SVG vector paths with zero text emojis.

---

## Quickstart Guide

### 1. Serve Locally
Run a local HTTP server from the project directory:

```bash
python3 -m http.server 8085
```

Navigate to `http://localhost:8085` in your web browser.

### 2. Department Login Identities
- **Finance (`Jane Smith`)**: Access to `finance_q3_report.html`.
- **Marketing (`Carlos Mendez`)**: Access to `marketing_launch.html`.
- **HR (`Sarah Jenkins`)**: Access to `hr_directory.html`.
- **Admin (`Alex Rivera`)**: Full access across all department pages and developer tools.

---

## Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+)
- **Styling**: CSS3 Custom Properties (Obsidian Dark System, `#131314` / `#1e1f20` / `#7cacff`)
- **Visual Engine**: GrapesJS Core
- **Typography**: Inter & JetBrains Mono (Google Fonts)

---

## License

MIT License — free for enterprise and developer use.
