/** exit animate case */
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'

export function AnimatePresenceCase() {
  const [visible, setVisible] = useState(true)

  return (
    <div className="w-100 h-100 text-center">
      <Button onClick={() => setVisible((pre) => !pre)}>toggle tap</Button>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.85,
            }}
            className="px-8 py-4 bg-blue-300 mt-4 rounded-lg "
          >
            <div className="w-80 h-60 bg-gray-400 mb-2"></div>
            Random Card
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
