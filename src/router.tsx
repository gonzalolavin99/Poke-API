import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { Loader } from './components/common/Loader'

const Landing = lazy(() => import('./pages/Landing'))
const PokeGrid = lazy(() => import('./pages/PokeGrid/index'))
const Pokedex = lazy(() => import('./pages/Pokedex/index'))

export function AppRouter() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<Loader fullScreen />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/pokegrid" element={<PokeGrid />} />
          <Route path="/pokedex/:id" element={<Pokedex />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}