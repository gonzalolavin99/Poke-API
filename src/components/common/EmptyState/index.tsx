import { motion } from 'framer-motion'
import { ReactNode } from 'react' // AÑADIDO IMPORT

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-12 text-center"
    >
      {icon && (
        <div className="mb-4 text-6xl opacity-50">
          {icon}
        </div>
      )}
      <h3 className="mb-2 text-xl font-semibold text-gray-700">{title}</h3>
      {description && (
        <p className="mb-4 max-w-md text-gray-500">{description}</p>
      )}
      {action}
    </motion.div>
  )
}