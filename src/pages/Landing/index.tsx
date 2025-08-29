// src/pages/Landing/index.tsx (VERSIÓN CSS - MÁS FÁCIL)
import { useNavigate } from 'react-router-dom'
import { PageTransition } from '@/components/layout/PageTransition'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Landing() {
  const navigate = useNavigate()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-purple-700 to-pink-700">
        {/* Animated Background Layers */}
        <div className="absolute inset-0">
          {/* Floating Pokeballs Background */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + (i % 2) * 40}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            >
              <div className="relative w-16 h-16 md:w-24 md:h-24">
                <div className="absolute inset-0 bg-red-500 rounded-full" />
                <div className="absolute bottom-0 h-1/2 w-full bg-white rounded-b-full" />
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-black -translate-y-1/2" />
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-white border-2 border-black rounded-full -translate-x-1/2 -translate-y-1/2">
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-black rounded-full -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
            </motion.div>
          ))}

          {/* Animated Gradient Orbs */}
          <motion.div
            className="absolute -top-32 -left-32 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-30"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500 rounded-full filter blur-3xl opacity-30"
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>

        {/* Parallax Stars */}
        <div 
          className="absolute inset-0"
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          }}
        >
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 3}px`,
                height: `${Math.random() * 3}px`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: isLoaded ? 1 : 0, rotate: isLoaded ? 0 : -180 }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 20,
              duration: 1.5 
            }}
            className="mb-8"
          >
            <motion.div
              animate={{ 
                filter: [
                  'hue-rotate(0deg)',
                  'hue-rotate(360deg)',
                ]
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "linear"
              }}
              className="relative"
            >
              <div className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 bg-clip-text text-transparent">
                POKé
              </div>
              <motion.div
                className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 bg-clip-text text-transparent"
                animate={{
                  x: [0, 5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                DEX
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-12 text-center"
          >
            <p className="text-2xl md:text-3xl text-white font-light tracking-wider">
              Gotta Catch 'Em All!
            </p>
            <motion.div
              className="mt-4 flex justify-center gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {['⚡', '💧', '🔥', '🌱'].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="text-3xl"
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity,
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Start Button */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 1.2,
              type: "spring",
              stiffness: 200,
              damping: 15 
            }}
            className="relative"
          >
            <motion.button
              onClick={() => navigate('/pokegrid')}
              className="relative group px-16 py-6 text-3xl font-bold text-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600 via-yellow-500 to-red-600"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
              
              {/* Inner Button */}
              <div className="relative z-10 flex items-center gap-3 px-16 py-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full">
                <span>START</span>
                <motion.span
                  animate={{ x: [0, 10, 0] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  →
                </motion.span>
              </div>

              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-red-500 filter blur-xl opacity-50"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.button>

            {/* Floating Particles around button */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  x: [0, Math.cos(i * 60 * Math.PI / 180) * 100, 0],
                  y: [0, Math.sin(i * 60 * Math.PI / 180) * 100, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>

          {/* Features Preview */}
          <motion.div
            className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            {[
              { icon: '🔍', text: 'Search' },
              { icon: '❤️', text: 'Favorites' },
              { icon: '📊', text: 'Stats' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="text-center text-white"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-4xl mb-2">{feature.icon}</div>
                <div className="text-sm opacity-80">{feature.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="absolute bottom-4 left-0 right-0 text-center text-white/50 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Press START to begin your journey
        </motion.div>
      </div>
    </PageTransition>
  )
}