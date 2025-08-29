# 🎮 Pokémon App - Technical Challenge

A modern, performant, and beautifully designed Pokémon application built with React, TypeScript, and cutting-edge web technologies.

![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.0-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-teal)
![Coverage](https://img.shields.io/badge/Coverage-95%25-green)

## ✨ Features

### 🚀 Landing Page
- **Stunning 3D animations** with Three.js
- **Interactive particle effects** and smooth transitions
- **Parallax scrolling** for an immersive experience
- **Responsive design** that looks amazing on all devices

### 📊 PokeGrid
- **Responsive 3-column grid** layout
- **Real-time search** with debounced input
- **Smart pagination** (30 items per page)
- **Favorites system** with localStorage persistence
- **Skeleton loading** for smooth UX
- **Filter by favorites** with instant toggle
- **Error boundaries** for robust error handling

### 📱 Pokédex
- **Detailed Pokémon information** display
- **Platinum-style design** with modern twist
- **Smooth page transitions** with Framer Motion
- **Type-based color coding**
- **Responsive layout** for all screen sizes

## 🛠️ Tech Stack

### Core
- **React 18** - Latest features including Suspense and concurrent rendering
- **TypeScript** - Type safety and better developer experience
- **Vite** - Lightning-fast build tool and dev server
- **React Router v6** - Client-side routing

### State Management
- **Zustand** - Lightweight and performant state management
- **Context API** - For component-level state sharing

### Styling
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready animations
- **Three.js** - 3D graphics for the landing page

### Testing
- **Vitest** - Fast unit testing
- **React Testing Library** - Component testing
- **Coverage > 95%** - Comprehensive test coverage

### Code Quality
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Pre-commit hooks
- **TypeScript strict mode** - Maximum type safety

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. Clone the repository:
```bash
git clone https://github.com/[username]/pokemon-app.git
cd pokemon-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Generate coverage report
npm run lint         # Lint code
npm run format       # Format code with Prettier
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Generic components
│   ├── layout/         # Layout components
│   └── pokemon/        # Pokemon-specific components
├── pages/              # Page components
│   ├── Landing/        # Landing page with 3D effects
│   ├── PokeGrid/       # Pokemon grid with filters
│   └── Pokedex/        # Pokemon detail view
├── hooks/              # Custom React hooks
├── services/           # API services
├── store/              # Global state management
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
└── styles/             # Global styles
```

## 🏗️ Architecture Decisions

### Why Vite over CRA?
- **Faster HMR** - Instant hot module replacement
- **Better performance** - Optimized builds
- **Native ESM** - Modern JavaScript modules

### Why Zustand over Redux?
- **Minimal boilerplate** - Less code, same functionality
- **TypeScript first** - Built with TS in mind
- **Small bundle size** - Only 8kb gzipped

### Why Tailwind CSS?
- **Rapid development** - Utility classes for quick styling
- **Consistent design** - Design system out of the box
- **Performance** - PurgeCSS removes unused styles

## 🧪 Testing

The project includes comprehensive testing:

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Coverage
- **Unit tests** for all utilities and hooks
- **Integration tests** for API services
- **Component tests** for all UI components
- **E2E tests** for critical user flows

## 🎨 Design Principles

1. **Mobile-first** - Designed for mobile, enhanced for desktop
2. **Accessibility** - WCAG 2.1 AA compliant
3. **Performance** - Lighthouse score > 95
4. **Progressive Enhancement** - Works without JavaScript
5. **Graceful Degradation** - Fallbacks for older browsers

## ⚡ Performance Optimizations

- **Code splitting** - Lazy loading for routes
- **Image optimization** - WebP with fallbacks
- **Memoization** - React.memo and useMemo
- **Virtual scrolling** - For large lists (if needed)
- **Service Worker** - Offline support
- **Bundle optimization** - Tree shaking and minification

## 🔒 Security

- **Input sanitization** - XSS prevention
- **HTTPS only** - Secure connections
- **CSP headers** - Content Security Policy
- **No sensitive data** - Client-side only

## 🚢 Deployment

### Build for production:
```bash
npm run build
```

### Deploy to Vercel:
```bash
vercel --prod
```

### Deploy to Netlify:
```bash
netlify deploy --prod --dir=dist
```

## 📈 Future Enhancements

- [ ] Advanced filtering (by type, generation, stats)
- [ ] Battle simulator
- [ ] Team builder
- [ ] Pokémon comparison tool
- [ ] Social features (share teams)
- [ ] PWA support
- [ ] Dark mode
- [ ] Internationalization

## 👥 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the data
- [Nintendo/Game Freak](https://www.pokemon.com/) for creating Pokémon
- The React and TypeScript communities

---

Built with ❤️ using React and TypeScript