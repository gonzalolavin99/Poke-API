import { motion } from 'framer-motion'

interface LoaderProps {
  fullScreen?: boolean
  size?: 'small' | 'medium' | 'large'
  text?: string
}

export function Loader({ fullScreen = false, size = 'medium', text }: LoaderProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  }

  const pokeball = (
    <motion.div
      className={`relative ${sizeClasses[size]}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-red-500 to-red-600" />
      <div className="absolute bottom-0 h-1/2 w-full rounded-b-full bg-white" />
      <div className="absolute left-1/2 top-1/2 h-2 w-full -translate-x-1/2 -translate-y-1/2 bg-gray-800" />
      <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gray-800 bg-white">
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-800" />
      </div>
    </motion.div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
        {pokeball}
        {text && (
          <motion.p
            className="mt-4 text-lg font-semibold text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {pokeball}
      {text && <p className="mt-2 text-sm text-gray-600">{text}</p>}
    </div>
  )
}
