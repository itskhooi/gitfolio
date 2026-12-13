# 43030 Professional Practice in Computing: Learning Portfolio

Static professional learning portfolio for **Si Khoi Tran (SID: 26227393)**, University of Technology Sydney (UTS), built with plain HTML5, CSS3, and vanilla JavaScript and deployed automatically to GitHub Pages via GitHub Actions.

- **Repository:** https://github.com/itskhooi/gitfolio
- **GitHub Pages URL:** https://itskhooi.github.io/gitfolio/

## 6-Section Structure & Assessment 3 Deep-Link Anchors

Use these anchor IDs when cross-referencing evidence from the Assessment 3 Final Report:

| Section | Anchor |
| :--- | :--- |
| 1. Overview & SFIA 9 Progress Snapshot | `#overview` |
| 2. Goal 1: Ethical Principles & Indigenous Professional Capability | `#goal-1` |
| 3. Goal 2: Foundational Skills in Cybersecurity (incl. 2024 Snowflake Case Study) | `#goal-2` |
| 4. Goal 3: Foundational Skills in Software Development Tools | `#goal-3` |
| 5. Goal 4: SIEM, EDR, IDS & Investigation Tooling | `#goal-4` |
| 6. Critical Reflection & Future Professional Development Roadmap | `#reflection-roadmap` (sub-anchors `#reflection` and `#roadmap`) |

## Project Structure & Assets

```text
/
├── index.html
├── styles.css
├── script.js
├── README.md
├── .github/
│   └── workflows/
│       └── deploy.yml
└── assets/
    ├── canvas-grades.png             (included: UTS Canvas Grades covering Goals 1, 2, and 3)
    ├── wsl-ssh-molly.png             (included: WSL SSH lab access)
    ├── wsl-john-snap-error.png       (included: WSL John the Ripper troubleshooting)
    ├── thm-completed-rooms-1.png     (included: TryHackMe completed rooms, part 1)
    ├── thm-completed-rooms-2.png     (included: TryHackMe completed rooms, part 2)
    └── github-actions-deploy.png     (add after pushing and enabling GitHub Pages Actions)
```

Any image not yet present in `assets/` renders a styled fallback placeholder showing the expected filename and caption so the layout stays intact during preview.

## Local Preview

Open `index.html` directly in a browser, or run a lightweight static server from the repository root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`. In your GitHub repository settings under **Settings > Pages**, ensure **Source** is set to **GitHub Actions**.
