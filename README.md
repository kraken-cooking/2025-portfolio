# Portfolio 2025

A modern, retro-themed portfolio website built with Next.js and TypeScript, featuring smooth animations and a responsive design.

## 🎨 Color Theme

The portfolio uses a retro-inspired color palette:

```css
--teal: #219C90;      /* Primary color, used for main actions and highlights */
--light-yellow: #FFF455;  /* Secondary color, used for accents */
--golden: #FFC700;     /* Tertiary color, used for special elements */
--coral: #EE4E4E;      /* Accent color, used for important highlights */
--dark: #0a0a0a;       /* Background color */
--white: #ffffff;      /* Text color */
```

## 🛠 Tech Stack

- **Framework**: [Next.js 15.2.4](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide Icons](https://lucide.dev/)
- **Development Tools**:
  - ESLint for code linting
  - PostCSS for CSS processing
  - Class Variance Authority for component styling

## 📁 Project Structure

```
2025-portfolio/
├── app/
│   ├── (home)/
│   │   ├── page.tsx         # Home page component
│   │   └── layout.tsx       # Home layout wrapper
│   ├── works/
│   │   └── page.tsx         # Works page component
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/
│   ├── animation/
│   │   └── AnimatedCounter.tsx  # Counter animation component
│   ├── home/
│   │   ├── WorksSection.tsx     # Recent works section
│   │   └── AchievementSection.tsx # Achievements section
│   ├── common/
│   │   └── Header.tsx           # Common header component
│   └── ui/
│       └── button.tsx           # Reusable button component
├── public/
│   └── works/                   # Project images
└── lib/
    └── utils.ts                 # Utility functions
```


## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Development Guidelines

- Use TypeScript for type safety
- Follow the existing color scheme for consistency
- Maintain responsive design principles
- Implement smooth animations for transitions
- Keep accessibility in mind
- Use semantic HTML elements
- Follow the DRY (Don't Repeat Yourself) principle

## 🔧 Configuration Files

- `next.config.ts`: Next.js configuration
- `postcss.config.mjs`: PostCSS configuration
- `components.json`: UI components configuration
- `tsconfig.json`: TypeScript configuration
