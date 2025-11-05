# Production Forensics Lab

**Interactive Music Production Learning for A-Level Music Technology**

An immersive, comprehensive web application designed to teach A-Level Music Technology students (Pearson Edexcel Component 4: Production) to analyze, deconstruct, and understand professional production techniques through hands-on experimentation and real-time parameter manipulation.

## Overview

Production Forensics Lab is built on research-informed pedagogy (Sweller's cognitive load theory, Rosenshine's principles) and connects abstract audio theory to concrete contemporary music examples. Every control provides immediate audible and visible feedback, making complex concepts accessible and engaging.

## Features

### 🎚️ Eight Interactive Modules

1. **Signal Flow Detective** - Learn signal routing and troubleshooting
2. **Frequency Surgeon** - Master EQ and frequency analysis (ACTIVE)
3. **Compression & Dynamics Lab** - Understand dynamics processing
4. **Reverb Time Machine** - Explore spatial effects through time
5. **Synthesis Patch Builder** - Build sounds from scratch
6. **Recording Technique Simulator** - Practice mic placement
7. **Production Analysis Database** - Deconstruct professional tracks
8. **Exam Question Generator** - Practice Component 4 questions

### 🎯 Key Features

- **Real-time Audio Processing** - Web Audio API with Tone.js
- **Visual Feedback** - Canvas-based visualizations for every concept
- **Progress Tracking** - localStorage-based persistence
- **Obsidian Integration** - Export sessions as markdown
- **Scaffolded Complexity** - Beginner → Intermediate → Advanced modes
- **Dark Mode** - Eye-friendly for extended study sessions
- **Accessibility** - WCAG 2.1 AA compliant
- **Responsive Design** - Works on desktop, tablet, and mobile

## Quick Start

### Installation

```bash
cd forensics-lab
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
forensics-lab/
├── src/
│   ├── audio/              # Audio engine and processing
│   │   └── AudioEngine.js  # Core audio functionality
│   ├── components/         # React components
│   │   ├── layout/         # Header, Sidebar, Footer
│   │   └── views/          # Dashboard, Settings, etc.
│   ├── modules/            # 8 interactive learning modules
│   ├── store/              # Zustand state management
│   │   └── appStore.js     # Global state
│   ├── styles/             # Global CSS and design system
│   │   └── index.css       # Design tokens and base styles
│   ├── utils/              # Utility functions
│   │   ├── audioVisualization.js  # Canvas visualization
│   │   └── obsidianExport.js      # Markdown export
│   ├── App.jsx             # Main application component
│   └── main.jsx            # Application entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tone.js** - Web Audio API framework
- **Zustand** - State management
- **React Router** - Navigation
- **Canvas API** - Visualizations

## Educational Philosophy

### Research-Informed Design

- **Cognitive Load Theory** - Progressive complexity revelation
- **Rosenshine's Principles** - Worked examples before practice
- **Multiple Modalities** - See, hear, read, manipulate
- **Immediate Feedback** - Every change has audible/visible result

### Pedagogical Approach

- **Contemporary Context** - Real tracks students listen to
- **"What If?" Scenarios** - Experimental learning
- **No Cognitive Overload** - Clear, focused modules
- **Specification Aligned** - Direct links to Component 4 criteria

## Obsidian Integration

Every module can export:
- Session summary markdown
- Parameter screenshots with annotations
- Student discoveries and notes
- Links to specification learning outcomes

Files follow the Obsidian format with YAML frontmatter and can be dropped directly into student learning journals.

## Progress Tracking

The application automatically tracks:
- Time spent in each module
- Completion status and progress percentage
- Session history and timestamps
- Achievements and milestones
- Custom module data (EQ presets, synthesis patches, etc.)

All data is stored locally in the browser's localStorage and can be exported as JSON for backup.

## Accessibility

- **Keyboard Navigation** - Full keyboard support
- **Screen Reader Friendly** - Semantic HTML and ARIA labels
- **High Contrast Support** - Respects system preferences
- **Reduced Motion** - Respects prefers-reduced-motion
- **Focus Indicators** - Clear visual focus states

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Roadmap

### Phase 1: Foundation ✅
- Core application architecture
- Audio engine foundation
- Layout components
- State management
- Basic module structure

### Phase 2: Core Modules (In Progress)
- Frequency Surgeon (Active)
- Compression Lab
- Reverb Time Machine
- Signal Flow Detective

### Phase 3: Advanced Modules
- Synthesis Patch Builder
- Recording Simulator
- Production Analysis
- Exam Generator

### Phase 4: Enhancement
- Advanced visualizations
- More audio examples
- Expanded question bank
- Machine learning audio analysis

## Contributing

This is an educational resource for A-Level Music Technology. Contributions, suggestions, and feedback are welcome!

## License

MIT License - Free for educational use

## Credits

Built for music technology teachers and students by educators who understand the challenges of teaching complex audio concepts.

---

**Production Forensics Lab** - Making professional production techniques accessible to all students.
