import { useNavigate } from 'react-router-dom'
import { PageTransition } from '@/components/layout/PageTransition'
import { Button } from '@/components/common/Button'
import { motion } from 'framer-motion'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <PageTransition>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="text-center">
          <motion.h1 
            className="mb-8 text-6xl font-bold text-white font-pokemon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
          >
            POKÉDEX
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={() => navigate('/pokegrid')}
              size="large"
              variant="primary"
              className="text-xl px-12 py-4"
            >
              START
            </Button>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}