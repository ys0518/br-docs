/** Spring Hook Case */

import { motion, useMotionValue, useSpring } from 'motion/react'

export function SpringHookCase() {
  const scale = useMotionValue(1)
  const scaleSpring = useSpring(scale, {
    // stiffness: 200,
    // damping: 30,
  })

  const onRangeChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    scale.set(parseFloat(ev.target.value))
  }

  return (
    <div className="flex items-center flex-col gap-8 justify-center ">
      <motion.button
        className="bg-black text-white px-3 py-2 rounded-md"
        style={{ scale: scaleSpring }}
      >
        Scale ⚖️
      </motion.button>
      <div className="mt-50 p-3 bg-white/10 rounded-xl flex items-center justify-center">
        <input
          type="range"
          min={0.5}
          max={5}
          step={0.01}
          defaultValue={1}
          onChange={onRangeChange}
        />
      </div>
    </div>
  )
}
