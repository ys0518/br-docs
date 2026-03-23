/** Spring Hook Case */

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

export function TransformHookCase() {
  const scale = useMotionValue(1)

  /**
   * 使 滑块范围 [1,5] 映射到scale [1,2]
   * ! 注意范围必须一致 [1,2, 5] -> [1, 1,5, 2]
   */
  const scaleTransform = useTransform(scale, [1, 5], [1, 2])
  const scaleSpring = useSpring(scaleTransform, {
    // stiffness: 200, damping: 20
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

export function TransformHookCase2() {
  const x = useMotionValue(0)
  const borderRadius = useTransform(x, [-200, 0, 200], ['50%', '0%', '50%'])
  const scale = useTransform(x, [-200, 0, 200], [1, 1, 1.5])
  const backgroundColor = useTransform(
    x,
    [-200, 0, 200],
    ['#365acb', '#98abd7', '#36cb64'],
  )
  return (
    <motion.div
      drag="x"
      style={{ x, borderRadius, scale, backgroundColor }}
      dragConstraints={{ left: 0, right: 0 }}
      className="w-20 h-20 bg-primary/50 "
    ></motion.div>
  )
}
