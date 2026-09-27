import { useEffect, useState, useMemo, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const defaultWords = ['SKILLS', 'MATCHING', 'SHORTLISTS', 'CAREERS']

const Letter = memo(function Letter({ char, letterDuration }) {
  return (
    <motion.span
      style={{ transformStyle: 'preserve-3d' }}
      variants={{
        initial: {
          rotateX: 90,
          y: 20,
          opacity: 0,
          filter: 'blur(8px)',
        },
        animate: {
          rotateX: 0,
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          transition: {
            duration: letterDuration,
            ease: [0.2, 0.65, 0.3, 0.9],
          },
        },
        exit: {
          rotateX: -90,
          y: -20,
          opacity: 0,
          filter: 'blur(8px)',
          transition: {
            duration: letterDuration * 0.67,
            ease: 'easeIn',
          },
        },
      }}
      className="inline-block"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
})

const Word = memo(function Word({
  text,
  staggerDelay,
  exitStaggerDelay,
  letterDuration,
  textClassName,
}) {
  const letters = useMemo(() => text.split(''), [text])

  return (
    <motion.div
      className={cn(
        'flex gap-[0.1em] text-4xl font-bold uppercase tracking-normal text-blue-300 md:text-6xl',
        textClassName
      )}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={{
        initial: { opacity: 1 },
        animate: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
        exit: {
          opacity: 1,
          transition: {
            staggerChildren: exitStaggerDelay,
          },
        },
      }}
    >
      {letters.map((char, index) => (
        <Letter
          key={`${char}-${index}`}
          char={char}
          letterDuration={letterDuration}
        />
      ))}
    </motion.div>
  )
})

export function FlipFadeText({
  words = defaultWords,
  interval = 2500,
  className,
  textClassName,
  letterDuration = 0.6,
  staggerDelay = 0.1,
  exitStaggerDelay = 0.05,
}) {
  const [index, setIndex] = useState(0)

  const updateIndex = useCallback(() => {
    setIndex((prev) => (prev + 1) % words.length)
  }, [words.length])

  useEffect(() => {
    const timer = setInterval(updateIndex, interval)
    return () => clearInterval(timer)
  }, [updateIndex, interval])

  const currentWord = useMemo(() => words[index], [words, index])

  return (
    <div className={cn('flex min-h-[1.2em] items-center justify-center', className)}>
      <div className="relative flex items-center justify-center" style={{ perspective: '1000px' }}>
        <AnimatePresence mode="wait">
          <Word
            key={currentWord}
            text={currentWord}
            staggerDelay={staggerDelay}
            exitStaggerDelay={exitStaggerDelay}
            letterDuration={letterDuration}
            textClassName={textClassName}
          />
        </AnimatePresence>
      </div>
    </div>
  )
}

export default FlipFadeText
