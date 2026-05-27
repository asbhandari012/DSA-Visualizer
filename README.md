# ⬡ DSA Visualizer

> An interactive, production-quality platform to visualize Data Structures & Algorithms — step by step, with beautiful animations.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Zustand](https://img.shields.io/badge/Zustand-state-orange?style=flat-square)

---

## Features

### Sorting Visualizer
- 6 algorithms: Bubble, Selection, Insertion, Merge, Quick, Heap Sort
- Animated color-coded bars (comparing / swapping / sorted / pivot)
- Real-time stats: comparisons, swaps, array accesses
- Step mode, pause/resume, speed & size sliders

### Searching Visualizer
- Linear Search and Binary Search
- Highlighted active / visited / eliminated elements
- lo / mid / hi pointers for Binary Search

### Stack, Queue, Linked List
- All CRUD operations with live animations
- Overflow/underflow detection with messages

### BST Visualizer
- Insert, Search, Clear
- Animated Inorder, Preorder, Postorder, Level Order traversals
- Auto-computed SVG layout

### Graph Visualizer
- BFS, DFS, Dijkstra on a weighted graph
- Animated node states: visited → current → path
- Edge path highlighting with weight labels

### Algorithm Info Panel
- Description, complexity, use cases
- Code viewer in JavaScript, Python, Java

---

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + CSS Variables
- **State**: Zustand
- **Animations**: React State + CSS Transitions

---

## Getting Started

```bash
git clone https://github.com/yourusername/dsa-visualizer.git
cd dsa-visualizer
npm install
npm run dev
```

Open http://localhost:3000

---

## Folder Structure

```
app/                    # Next.js App Router pages
  page.tsx              # Landing page
  dashboard/            # Dashboard
  visualizers/          # 7 visualizer pages
components/
  layout/               # Navbar, Sidebar, VisualizerLayout
  shared/               # AlgorithmPanel
  ui/                   # Button, Select, Slider, etc.
lib/
  algorithms/           # Step generators (sorting, searching, graph)
  constants/            # Default graph, visualizer metadata
  store/                # Zustand state stores
  types/                # All TypeScript interfaces
  utils/                # Helpers, color functions
```

---

## Deployment

```bash
npm run build
# Deploy to Vercel, Netlify, or any Node host
```

---

## Future Improvements

- A* pathfinding
- AVL Tree with balancing
- Algorithm comparison mode (side-by-side)
- Custom array input
- Sound effects
- Export animation as GIF
- Quiz mode

---

MIT License
