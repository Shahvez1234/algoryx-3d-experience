# NEXORA — Interactive 3D Robotics Experience

An immersive and modern 3D web experience built around robotics, artificial intelligence, and next-generation human-machine interaction.

NEXORA combines a responsive frontend with an interactive 3D robot model sourced from the **Algoryx Community**, turning the 3D asset into a central part of the website experience rather than simply using it as a visual decoration.

---

## 🚀 Live Demo

**Live Website:**  
https://algoryx-3d-experience-chi.vercel.app/

**GitHub Repository:**  
https://github.com/Shahvez1234/algoryx-3d-experience

---

## ✨ Features

- Interactive 3D robot model
- Algoryx Community 3D asset integration
- Mouse-based 3D interaction
- Automatic robot rotation
- Floating 3D animation
- Responsive desktop and mobile layout
- Modern dark futuristic UI
- Neon accent-based visual design
- Smooth scrolling navigation
- Hero section with interactive 3D experience
- About section
- Capabilities section
- Technology section
- Interactive CTA section
- Responsive navigation
- Contact shadows and environment lighting
- Lazy-loaded 3D experience
- Optimized production build
- Component-based React architecture

---

## 🧠 Concept

**NEXORA** is a futuristic robotics platform concept focused on the intersection of intelligent machines, artificial intelligence, and human-centered design.

The website explores the idea of technology becoming more natural, interactive, and accessible through a combination of:

- Robotics
- Artificial Intelligence
- Computer Vision
- Machine Intelligence
- Human Interaction
- 3D Web Experiences

The interactive robot is positioned as the main visual element of the hero section, allowing visitors to directly interact with the 3D asset.

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### 3D

- Three.js
- React Three Fiber
- React Three Drei
- GLB 3D model

### Deployment

- Vercel

### Development Tools

- Git
- GitHub
- ESLint

---

## 🤖 Algoryx 3D Asset Integration

The project uses a 3D robot asset obtained from the **Algoryx Community** as required by the project task.

The model is stored locally as:

```text
public/models/Robot.glb
```

It is loaded into the React application using React Three Fiber and Drei:

```jsx
const { scene } = useGLTF("/models/Robot.glb");
```

The model is then integrated into a Three.js scene with:

- Environment lighting
- Floating animation
- Automatic rotation
- Mouse interaction
- Contact shadows
- Responsive camera behavior

The goal was to make the 3D asset an important part of the user experience rather than simply displaying a static model.

---

## 🎮 Interactive 3D Experience

The robot can be interacted with directly through the 3D viewport.

Users can:

- Rotate the robot using the mouse
- Explore different viewing angles
- Observe the floating animation
- Experience automatic rotation

The camera controls are intentionally limited to keep the interaction smooth and prevent unwanted movement across the website.

---

## 📱 Responsive Design

The website has been designed to work across desktop and mobile devices.

### Desktop

- Large hero typography
- Interactive 3D robot
- Full navigation
- Multi-column content layouts
- Spacious section layouts

### Mobile

- Responsive typography
- Stacked layouts
- Mobile-friendly 3D viewport
- Responsive navigation
- Single-column capability cards
- Optimized spacing
- Responsive technology section

The 3D scene and surrounding interface adapt to smaller screen sizes without changing the overall visual concept.

---

## ⚡ Performance Optimization

3D web experiences can introduce additional rendering and loading costs, so performance was considered during development.

The project includes:

- Lazy loading of the 3D scene
- GLB asset loading
- Optimized WebGL configuration
- High-performance WebGL preference
- Controlled device pixel ratio
- Production Vite build
- Removal of unnecessary animation dependencies
- Responsive rendering configuration

The 3D scene is lazy-loaded using React:

```jsx
const RobotScene = lazy(() => import("./components3d/RobotScene"));
```

This allows the main application interface to begin loading without requiring the complete 3D scene to be included in the initial JavaScript execution path.

---

## 🎨 Design System

NEXORA uses a futuristic and minimal robotics-inspired visual language.

### Visual Characteristics

- Dark background
- Neon green accent
- High-contrast typography
- Large editorial headings
- Minimal navigation
- Soft 3D lighting
- Subtle glow effects
- Thin borders
- Spacious layouts
- Responsive components

The design intentionally combines a minimal interface with a visually rich interactive 3D element.

---

## 🧩 Website Sections

### Hero

The main landing section introduces NEXORA and places the interactive 3D robot at the center of the visual experience.

### About

Introduces the concept of intelligent and human-centered robotics.

### Capabilities

Highlights three core areas:

1. Computer Vision
2. Machine Intelligence
3. Human Interaction

### Technology

Explores the relationship between robotics, artificial intelligence, and interactive design.

### CTA

Encourages visitors to continue exploring the NEXORA experience.

### Footer

Provides project branding and closing information.

---

## 📁 Project Structure

```text
algoryx-3d-experience/
│
├── public/
│   ├── models/
│   │   └── Robot.glb
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Capabilities.jsx
│   │   ├── CTA.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── Technology.jsx
│   │
│   ├── components3d/
│   │   ├── Robot.jsx
│   │   └── RobotScene.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .vscode/
│   └── settings.json
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Structure Overview

- `components/` — Reusable website sections and UI components.
- `components3d/` — React Three Fiber and Three.js components responsible for the interactive 3D robot.
- `assets/` — Frontend assets used by the interface.
- `public/models/` — Algoryx Community 3D model used in the experience.
- `App.jsx` — Main application composition.
- `App.css` — Main website styling and responsive layouts.
- `index.css` — Global CSS rules.
- `main.jsx` — Application entry point.

---

## 💻 Installation

Clone the repository:

```bash
git clone https://github.com/Shahvez1234/algoryx-3d-experience.git
```

Navigate into the project:

```bash
cd algoryx-3d-experience
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local development URL provided by Vite.

---

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

---

## 🌐 Deployment

The project is deployed using **Vercel**.

### Live Website

https://algoryx-3d-experience-chi.vercel.app/

The application is built using Vite and deployed as a production-ready frontend.

---

## 📋 Task Requirements

This project was developed for the **Algoryx Community 3D Web Experience** task.

| Requirement | Status |
|---|---|
| Modern frontend | ✅ |
| Responsive desktop layout | ✅ |
| Responsive mobile layout | ✅ |
| Professional navigation | ✅ |
| Hero section | ✅ |
| Multiple content sections | ✅ |
| Algoryx Community 3D asset | ✅ |
| Interactive 3D experience | ✅ |
| Footer | ✅ |
| Typography and spacing | ✅ |
| Smooth interactions | ✅ |
| Component architecture | ✅ |
| Performance considerations | ✅ |
| Production deployment | ✅ |

---

## 🎯 Learning Outcomes Demonstrated

The project demonstrates practical experience with:

- 3D asset integration
- React component architecture
- Three.js fundamentals
- React Three Fiber
- Responsive web design
- Interactive user interfaces
- WebGL-based experiences
- Performance optimization
- Production builds
- Git and GitHub
- Vercel deployment

---

## 🔧 Development Workflow

The project was developed using a component-based structure.

The main development flow was:

```text
React Application
       ↓
Reusable UI Components
       ↓
3D Scene Component
       ↓
React Three Fiber
       ↓
Three.js
       ↓
Algoryx Robot Model
       ↓
Responsive Production Website
```

The 3D scene is isolated inside the `components3d` directory to keep the 3D logic separate from the regular website UI.

---

## 📊 Quality & Testing

Before deployment, the project was tested using:

```bash
npm run lint
```

and:

```bash
npm run build
```

The production build completed successfully.

The deployed website was also tested for:

- 3D model visibility
- Mouse interaction
- Automatic rotation
- Mobile responsiveness
- Desktop responsiveness
- Navigation
- Section scrolling
- Production asset loading

---

## 👨‍💻 Developer

### Shahvez Ansari

Computer Engineering Student & Full-Stack Developer

**GitHub:**  
https://github.com/Shahvez1234

**Project Repository:**  
https://github.com/Shahvez1234/algoryx-3d-experience

---

## 📄 License

This project was created for educational, portfolio, and task-submission purposes.

The 3D asset used in this project was sourced from the **Algoryx Community** according to the requirements of the project task.

---