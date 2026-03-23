/**
 * * A simple example demonstrating the use of variants in Motin.
 *
 * when to use variants?
 *  - When you have multiple components that share the same animation states.
 *  - When you want to define complex animation sequences that involve multiple states.
 *  - When you want to improve code readability and maintainability by grouping related animations together.
 *
 * In this example, we define two variants: "open" and "closed". The box will animate between these two states when the button is clicked.
 */

import { motion, AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { XIcon } from 'lucide-react'

export function VariantsCase() {
  const [visible, setVisible] = useState(false)
  const variants = {
    open: {
      opacity: 1,
      y: 0,
    },
    closed: {
      opacity: 0,
      y: 20,
    },
  }

  return (
    <div className="w-100 h-125 relative">
      <AnimatePresence>
        {visible && (
          <motion.div
            variants={variants}
            initial="closed"
            animate="open"
            exit="closed"
            className="space-y-2 px-8 py-4 bg-primary/30 rounded-lg shadow-lg"
          >
            <header className="flex items-center justify-end">
              <motion.div
                variants={{
                  open: {
                    scale: 1,
                    transition: { type: 'spring', stiffness: 200, delay: 0.15 },
                  },
                  closed: { scale: 0 },
                }}
                className=""
              >
                <XIcon className="w-6 h-6" />
              </motion.div>
            </header>
            <motion.div
              variants={{
                open: { opacity: 1, transition: { delay: 0.15 } },
                closed: { opacity: 0 },
              }}
              className="bg-gray-400 w-80 h-80"
            ></motion.div>
            <motion.p
              variants={{
                open: { opacity: 1, x: 0, transition: { delay: 0.15 } },
                closed: { opacity: 0, x: -20 },
              }}
              className="text-lg "
            >
              Random Card
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        className="absolute bottom-4"
        onClick={() => setVisible((pre) => !pre)}
      >
        Toggle Modal
      </Button>
    </div>
  )
}
