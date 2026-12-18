'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, MotionConfig } from 'framer-motion'

interface Milestone {
 year: string
 event: string
}

interface TimelineProps {
 milestones: Milestone[]
}

export function AnimatedTimeline({ milestones }: TimelineProps) {
 const [activeIndex, setActiveIndex] = useState(0)

 return (
  <MotionConfig reducedMotion="user">
  <div className="space-y-0">
   {milestones.map((milestone, i) => (
    <motion.div
     key={i}
     initial={{ opacity: 0, x: -20 }}
     whileInView={{ opacity: 1, x: 0 }}
     viewport={{ once: true, margin: '-50px' }}
     transition={{ duration: 0.5, delay: i * 0.1 }}
     className="relative"
    >
     <button
      onClick={() => setActiveIndex(i)}
      className="w-full text-left group"
     >
      <div className="flex gap-6 items-start py-4">
       <div className="flex-shrink-0 w-24 pt-0.5">
        <span className={`text-sm font-bold transition-colors ${activeIndex === i ? 'text-[#7C3AED]' : 'text-muted-foreground'}`}>
         {milestone.year}
        </span>
       </div>
       <div className="relative flex-shrink-0">
        <motion.div
         animate={{
          scale: activeIndex === i ? 1.2 : 1,
          backgroundColor: activeIndex === i ? '#7C3AED' : '#7C3AED',
         }}
         className="w-4 h-4 rounded-full bg-[#7C3AED] ring-4 ring-[#7C3AED]/20 z-10 relative"
        />
        {i < milestones.length - 1 && (
         <div className="absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-border" />
        )}
       </div>
       <motion.div
        animate={{
         paddingLeft: activeIndex === i ? '1rem' : '0.5rem',
        }}
        className="flex-1 min-w-0 pb-8"
       >
        <motion.p
         animate={{
          color: activeIndex === i ? 'var(--foreground)' : 'var(--muted-foreground)',
          fontWeight: activeIndex === i ? 600 : 400,
         }}
         className="leading-relaxed break-words"
        >
         {milestone.event}
        </motion.p>
       </motion.div>
      </div>
     </button>
    </motion.div>
   ))}

   <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: milestones.length * 0.1 }}
    className="flex gap-6 items-start py-4"
   >
    <div className="flex-shrink-0 w-24 pt-0.5">
     <span className="text-sm font-bold text-muted-foreground">A venir</span>
    </div>
    <div className="flex-shrink-0 w-4 h-4 rounded-full border-2 border-[#7C3AED] bg-background ring-4 ring-[#7C3AED]/10" />
    <div className="flex-1 pl-2">
     <p className="text-muted-foreground leading-relaxed">
      Votre feedback faconne notre roadmap. Contactez-nous pour nous dire ce que vous attendez d&apos;urcrm.
     </p>
    </div>
   </motion.div>
  </div>
  </MotionConfig>
 )
}

interface StatCardProps {
 target: number
 suffix: string
 decimals?: number
 label: string
 index: number
}

function useCountAnimation(target: number, decimals: number = 0, isVisible: boolean) {
 const [count, setCount] = useState(0)
 const animationRef = useRef<number | null>(null)
 const startTimeRef = useRef<number | null>(null)

 const easeOutExpo = (x: number): number => {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x)
 }

 const animate = useCallback((timestamp: number) => {
  if (!startTimeRef.current) startTimeRef.current = timestamp
  const elapsed = timestamp - startTimeRef.current
  const duration = 2000
  const progress = Math.min(elapsed / duration, 1)
  const easedProgress = easeOutExpo(progress)

  setCount(Number((target * easedProgress).toFixed(decimals)))

  if (progress < 1) {
   animationRef.current = requestAnimationFrame(animate)
  }
 }, [target, decimals])

 useEffect(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (isVisible) {
   if (prefersReducedMotion) {
    setCount(target)
   } else {
    startTimeRef.current = null
    animationRef.current = requestAnimationFrame(animate)
   }
  } else {
   setCount(0)
   if (animationRef.current) {
    cancelAnimationFrame(animationRef.current)
   }
  }

  return () => {
   if (animationRef.current) {
    cancelAnimationFrame(animationRef.current)
   }
  }
 }, [isVisible, animate, target])

 return count
}

function StatCard({ target, suffix, decimals = 0, label, index }: StatCardProps) {
 const ref = useRef<HTMLDivElement>(null)
 const [isVisible, setIsVisible] = useState(false)
 const count = useCountAnimation(target, decimals, isVisible)

 useEffect(() => {
  const observer = new IntersectionObserver(
   ([entry]) => {
    setIsVisible(entry.isIntersecting)
   },
   { threshold: 0.1 }
  )

  if (ref.current) {
   observer.observe(ref.current)
  }

  return () => observer.disconnect()
 }, [])

 return (
  <motion.div
   ref={ref}
   initial={{ opacity: 0, y: 30, scale: 0.95 }}
   whileInView={{ opacity: 1, y: 0, scale: 1 }}
   viewport={{ once: false, margin: '-50px' }}
   transition={{ duration: 0.5, delay: index * 0.1 }}
   className="text-center p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg transition-all"
  >
   <div className="text-[48px] font-bold text-[#7C3AED] mb-2 tabular-nums">
    {decimals > 0 ? count.toFixed(decimals) : count}{suffix}
   </div>
   <p className="text-muted-foreground font-medium">{label}</p>
  </motion.div>
 )
}

interface StatsGridProps {
 stats: Array<{
  target: number
  suffix: string
  decimals?: number
  label: string
 }>
}

export function AnimatedStats({ stats }: StatsGridProps) {
 return (
  <MotionConfig reducedMotion="user">
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
   {stats.map((stat, i) => (
    <StatCard
     key={i}
     index={i}
     target={stat.target}
     suffix={stat.suffix}
     decimals={stat.decimals}
     label={stat.label}
    />
   ))}
  </div>
  </MotionConfig>
 )
}
