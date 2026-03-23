import { Button } from '@/components/ui/button'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  scale,
} from 'motion/react'
import { XIcon } from 'lucide-react'
import { useState } from 'react'
import { AnimatePresenceCase } from '@/features/basic/AnimatePresenceCase'
import { VariantsCase } from '@/features/basic/VariantsCase'

function Homepage() {
  const [index, setIndex] = useState(0)

  const variants = {
    visible: {
      scaleX: [0, 1, 1, 1, 1],
      x: ['-100%', '0%', '0%', '0%', '0%'],
      opacity: [0, 1, 1, 1, 1],
      borderRadius: '0px',
      rotateX: [0, 0, 0, 0, 0],
      transition: {
        duration: 2,
        times: [0, 0.2, 0.5, 0.8, 1],
      },
    },
    hidden: {},
    exit: {
      scaleX: [1, 0],
      x: ['0%', '100%'],
      opacity: [1, 0],
      borderRadius: '0px',
      rotateX: [0, 90],
      transition: { duration: 2, times: [0, 0.2, 0.5, 0.8, 1] },
    },
  }
  const tabs = [
    {
      id: 0,
      label: 'Tab 1',
      content: 'This is the content of Tab 1hahhahha',
      bgColor: 'bg-blue-100',
    },
    {
      id: 1,
      label: 'Tab 2',
      content: 'This is the content of Tab 2asdads',
      bgColor: 'bg-green-300',
    },
    {
      id: 2,
      label: 'Tab 3',
      content: 'This is the content of Tab 31',
      bgColor: 'bg-yellow-200',
    },
  ]
  return (
    <div className="flex flex-col items-center justify-center min-h-full">
      <div className="">
        <div className="flex bg-gray-200">
          <div
            className="flex flex-col items-center justify-center px-4 py-2 rounded-lg relative"
            onClick={() => setIndex(0)}
          >
            <span className="">Tab1</span>
            {index === 0 && (
              <motion.div
                layoutId="underline"
                className={`bg-red-400 h-0.5 w-full absolute bottom-0`}
              ></motion.div>
            )}
          </div>
          <div
            className="flex flex-col items-center justify-center px-4 py-2 rounded-lg relative"
            onClick={() => setIndex(1)}
          >
            <span className="">Tab2</span>
            {index === 1 && (
              <motion.div
                layoutId="underline"
                className="bg-red-400 h-0.5 w-full absolute bottom-0"
              ></motion.div>
            )}
          </div>
          <div
            className="flex flex-col items-center justify-center px-4 py-2 rounded-lg relative"
            onClick={() => setIndex(2)}
          >
            <span className="">Tab3asdfdfff </span>
            {index === 2 && (
              <motion.div
                layoutId="underline"
                className="bg-red-400 h-0.5 w-full absolute bottom-0"
              ></motion.div>
            )}
          </div>
        </div>

        <div className="h-50 relative">
          <AnimatePresence mode="sync">
            <motion.div
              key={tabs[index].id}
              variants={variants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`${tabs[index].bgColor} absolute inset-0 origin-top-left`}
            >
              {tabs[index].content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

export default Homepage
