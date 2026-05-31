# 🌌 AlgoVerse — Visual DSA Learning Platform

> [!IMPORTANT]
> **AlgoVerse** is a premium, interactive, and gamified web application designed to help developers master coding interview patterns. Rather than just staring at static code, AlgoVerse provides a step-by-step interactive workspace where algorithms come alive in real-time.

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Material UI v9**, AlgoVerse features high-fidelity micro-animations, customizable visualization playgrounds, line-by-line code tracing, and gamified progress tracking.

---

## ✨ Features

AlgoVerse is packed with features designed to bridge the gap between abstract algorithmic concepts and hands-on implementation:

### 📊 1. Personal Dashboard
- **Learning Overview:** Tracks total XP, daily streaks, level progression, and problems solved.
- **Goal Center:** View active roadmaps, complete daily challenges, and review your current path.
- **Pattern Spotlight:** Spotlights foundational coding patterns based on current learning recommendations.

### 🪟 2. Interactive Algorithmic Workspace
- **Mock Array Editor:** Allows you to input custom test arrays, modify values on the fly, and change inputs to see how the algorithm behaves dynamically.
- **Custom Controls:** Run animations, play/pause execution, step forward/backward, and adjust animation speed.
- **Visual Grid Overlay:** Watch arrays, pointers (`left`, `right`), window boundaries, and states update with smooth, hardware-accelerated animations powered by Framer Motion.
- **Live Metrics Counter:** Displays dynamic updates for variables like `window_sum`, `max_sum`, and current active window indices.

### 💻 3. Line-by-Line Code Visualizer
- **Multi-Language Solutions:** Instant toggles between high-quality solutions in **Python**, **JavaScript**, **Java**, and **C++**.
- **Active Step Tracer:** Watch the exact executing line of code highlight dynamically in sync with the visual state of the array visualization.
- **Custom Tokenizer:** A built-in code tokenizer highlighting keywords, strings, and integers for maximum readability.

### 🎙️ 4. Voice & Text Step Narrator
- **Step Narrator:** Detailed verbal explanations detailing exactly *why* the pointers are shifting, *how* values are calculated, and *what* condition is evaluated next.
- **Voice Synthesis Support:** Text-to-speech option to hear narrations read aloud as you step through the algorithm.
- **Operational Timeline:** A complete operational trace that logs every preceding state for retro-active debugging and walkthrough analysis.

### 🏆 5. Gamification & Achievements
- **Level & XP Systems:** Earn XP for completing problems and exploring new patterns.
- **Unlockable Badges:** Earn gamified badges (e.g., "First Step", "Pattern Master", "Streak Champ") celebrating milestones and achievements.
- **Bookmarks & Favorites:** Save complex problems and patterns for quick access and practice later.

---

## 🛠️ Technology Stack

AlgoVerse leverages a state-of-the-art frontend architecture to achieve butter-smooth performance and visual excellence:

| Technology / Library | Version | Purpose |
| :--- | :--- | :--- |
| **React** | `v19` | Core UI library for declarative and efficient rendering. |
| **TypeScript** | `v6` | Strict static typing for bug-free, self-documenting code. |
| **Vite** | `v8` | High-performance bundling and blazing fast Hot Module Replacement (HMR). |
| **Tailwind CSS** | `v4` | Modern, utility-first CSS engine for responsive custom styling. |
| **Material UI** | `v9` | Professional, themeable layout modules and visual UI widgets. |
| **Framer Motion** | `v12` | Fluid page transitions, index pointer motions, and micro-animations. |
| **React Flow** | `v11` | Canvas rendering for maps, roadmap graphs, and visual components. |
| **D3.js** | `v7` | Math-bound rendering for complex custom graph layouts and visualizations. |
| **Zustand** | `v5` | Ultra-lightweight global state management for application config and visualizer steps. |
| **Monaco Editor** | `v4` | Embedded high-fidelity coding experience for problems. |

---

## 📂 Project Architecture

```
Algoverse/
├── .vscode/               # Workspace configuration
├── dist/                  # Production builds
├── public/                # Static public assets (Vite logo, icons)
├── src/
│   ├── assets/            # App-wide media, icons, and illustrations
│   ├── components/
│   │   ├── layout/        # AppLayout, Sidebar, TopBar (Responsive Shell)
│   │   └── visualizers/   # Core visual widget modules, CodeVisualizer, StepNarrator, controls
│   ├── data/              # Core datasets (achievements.ts, patterns.ts, problems.ts)
│   ├── pages/             # App views (Dashboard, Patterns, Roadmap, Problems, Achievements, Settings)
│   ├── store/             # Zustand state management (appStore.ts, animationStore.ts)
│   ├── theme/             # Material UI Context & customized light/dark design tokens
│   ├── types/             # Common TypeScript interfaces and types
│   ├── utils/             # Visualization logic, step generators, and algorithm codes
│   ├── App.tsx            # Main router and transition controller
│   ├── index.css          # Tailored global typography and CSS custom design tokens
│   └── main.tsx           # Application entrypoint
├── index.html             # HTML entry and external font integrations (Poppins, Inter, JetBrains Mono)
├── package.json           # Active dependencies and developer scripts
├── tsconfig.json          # TypeScript workspace settings
└── vite.config.ts         # Vite bundler configurations & plugin bindings
```

---

## 🚀 Getting Started

Follow these steps to set up AlgoVerse locally on your development machine:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version `18+` recommended).

### 2. Installation
Clone the repository and install the dependencies:
```bash
# Clone the repository
git clone https://github.com/your-username/Algoverse.git
cd Algoverse

# Install packages
npm install
```

### 3. Run Development Server
Start the development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
The application will run on `http://localhost:5173`. Open this URL in your web browser to explore.

### 4. Build for Production
To bundle the project for optimal production performance:
```bash
# Compile TypeScript and build package
npm run build

# Preview production build locally
npm run preview
```

---

## 🧠 Supported Coding Patterns

AlgoVerse features structural breakdowns, interactive visualization templates, and curated practice challenges for **17 foundational patterns**:

1. **🪟 Sliding Window** *(Interactive Visualizer Active)* — process contiguous subarrays or substrings using a moving window.
2. **👆 Two Pointers** — traverse data arrays from different positions simultaneously.
3. **🔍 Binary Search** — halve monotonic search spaces recursively.
4. **🌳 Backtracking** — explore state trees and backtrack on invalid constraints.
5. **💎 Dynamic Programming** — optimize subproblems with memoization and tabulation.
6. **🏆 Greedy** — perform locally optimal decisions to achieve global outcomes.
7. **🔄 Recursion** — decompose problems into smaller instances of themselves.
8. **🌲 Tree Traversal** — depth-first (pre/in/post-order) and breadth-first level traversals.
9. **🕸️ Graph Traversal** — explore topological sort, cycles, and connectivity paths.
10. **📊 Heap / Priority Queue** — access minimum or maximum constraints in $O(1)$.
11. **📚 Stack** — Last-In-First-Out (LIFO) tracking for expressions and recursive histories.
12. **📬 Queue** — First-In-First-Out (FIFO) processing for BFS loops.
13. **🔗 Union Find** — disjoint sets merges and connectivity lookups with path compression.
14. **📈 Monotonic Stack** — maintain sorted state elements to find next greater/smaller attributes.
15. ** Trie (Prefix Tree)** — efficient character-by-character string matching and auto-completes.
16. **🌐 Segment Tree** — range aggregation queries and index-point updates in logarithmic time.
17. **⚡ Bit Manipulation** — perform low-level logical checks and numerical modifications.

---

## 🎨 Interactive Playgrounds — In Action

Here is an overview of how to get the most out of the **Sliding Window Playground**:

> [!TIP]
> 1. Select the **"Maximum Sum Subarray of Size K"** problem in the workspace.
> 2. Click on individual cells in the **Array** row to edit their numeric values (from `-99` to `99`), or click **"Random"** to generate a new array.
> 3. Click the **+** or **-** icons next to **Size (k)** to expand or shrink the window size.
> 4. Hit **Play** to start the animation, and observe how the code highlights the exact line running.
> 5. Turn on **Speech Synthesis** in settings to have each step narrated to you!

---

## 🤝 Contribution & Feedback

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make to **AlgoVerse** are **greatly appreciated**.

If you have suggestions, questions, or bug reports, feel free to open an issue or create a pull request:
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
