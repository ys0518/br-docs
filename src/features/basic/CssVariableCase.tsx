/** Css varibale Case */

import { motion } from 'motion/react'

export function CssVariableCase() {
  return (
    <motion.div
      initial={{ '--x': '0px' }}
      animate={{
        '--x': '100px',
      }}
      transition={{
        repeat: Infinity,
        repeatType: 'reverse',
        duration: 2,
      }}
      className="bg-orange-300 px-4 py-2 flex flex-col gap-2 w-80"
    >
      <div className="bg-white px-4 py-2 translate-x-(--x) w-40">
        CSS variables are cool!
      </div>
      <div className="bg-white px-4 py-2 translate-x-(--x) w-40">
        CSS variable
      </div>
    </motion.div>
  )
}
