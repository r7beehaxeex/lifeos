# LifeOS — Your Personal Workspace

LifeOS is a clean, calm personal workspace for organizing tasks, notes, and goals in one place. This open-source starter is designed to be approachable for contributors and easy to run locally.

![LifeOS dashboard](https://placehold.co/1200x650/191c27/a78bfa?text=LifeOS+Dashboard)

## Features

- **Dashboard:** At-a-glance task, note, and goal summaries.
- **Task manager:** Add tasks, choose priority, complete them, search, and delete.
- **Notes:** Create and remove notes with a simple card-based layout.
- **Goals:** Track goals and update progress with sliders.
- **Activity view:** See a quick workspace summary.
- **Dark and light themes:** Toggle themes; your preference is saved.
- **Local persistence:** Tasks, notes, goals, and theme are saved in browser `localStorage`.
- **Responsive UI:** Works on desktop, tablet, and mobile.
- **No API key required:** The starter works out of the box without an AI service.

## Tech stack

- React 18 + TypeScript
- Vite
- Lucide React icons
- CSS with responsive layouts and theme variables

## Run locally

### Requirements

- Node.js 18.18+ (Node.js 20+ recommended)
- npm

### Install and start

```bash
git clone https://github.com/YOUR-USERNAME/lifeos.git
cd lifeos
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Data and privacy

This demo stores data only in the current browser's local storage. It does not send tasks, notes, or goals to a server. Clearing browser storage removes this local data. There is currently no account system, cloud sync, or built-in AI integration.

## Project structure

```text
lifeos/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── LICENSE
├── .gitignore
└── src/
    ├── App.tsx
    ├── main.tsx
    └── styles.css
```

## Roadmap

- [ ] Optional AI note summaries and planning assistant
- [ ] User accounts and secure cloud sync
- [ ] Calendar integration
- [ ] Markdown editor and note export
- [ ] Keyboard shortcuts and command palette
- [ ] Tests and accessibility improvements

## Contributing

Contributions, issues, and feature requests are welcome. For larger changes, open an issue first to discuss the proposal. Keep pull requests focused, document user-facing changes, and avoid committing secrets or personal data.

## License

LifeOS is released under the MIT License. See [LICENSE](./LICENSE).

---

**LifeOS — One workspace. Your entire life, organized.**
