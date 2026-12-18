'use client'

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import {
 Timeline,
 TimelineItem,
 TimelineHeader,
 TimelineSeparator,
 TimelineIndicator,
 TimelineDate,
 TimelineContent,
} from '@/components/reui/timeline'

interface Milestone {
 year: string
 event: string
}

interface TimelineProps {
 milestones: Milestone[]
}

export function AnimatedTimeline({ milestones }: TimelineProps) {
 const [activeStep, setActiveStep] = useState(1)

 return (
  <MotionConfig reducedMotion="user">
   <Timeline
    role="group"
    aria-label="Chronologie de l’histoire d’urcrm"
    value={activeStep}
    onValueChange={setActiveStep}
    className="w-full max-w-2xl"
   >
    {milestones.map((milestone, i) => (
     <motion.div
      key={i}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
     >
      <TimelineItem
       step={i + 1}
       className="cursor-pointer group-data-[orientation=vertical]/timeline:ms-32"
      >
       <TimelineHeader>
        <TimelineSeparator />
        <TimelineDate className="absolute -left-32 w-24 text-right">
         {milestone.year}
        </TimelineDate>
        <TimelineIndicator />
       </TimelineHeader>
       <TimelineContent className="pb-8 pl-6 pt-0.5">
        <p className="leading-relaxed break-words">
         {milestone.event}
        </p>
       </TimelineContent>
      </TimelineItem>
     </motion.div>
    ))}

    <motion.div
     initial={{ opacity: 0, x: -20 }}
     whileInView={{ opacity: 1, x: 0 }}
     viewport={{ once: true }}
     transition={{ duration: 0.5, delay: milestones.length * 0.1 }}
    >
     <TimelineItem
      step={milestones.length + 1}
      className="cursor-pointer group-data-[orientation=vertical]/timeline:ms-32"
     >
      <TimelineHeader>
       <TimelineDate className="absolute -left-32 w-24 text-right">
        À venir
       </TimelineDate>
       <TimelineIndicator />
      </TimelineHeader>
      <TimelineContent className="pb-0 pl-6 pt-0.5">
       <p className="leading-relaxed">
        Votre feedback façonne notre roadmap. Contactez-nous pour nous dire ce que vous attendez d&apos;urcrm.
       </p>
      </TimelineContent>
     </TimelineItem>
    </motion.div>
   </Timeline>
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

function subscribeToReducedMotion(callback: () => void) {
 const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
 mediaQuery.addEventListener('change', callback)
 return () => mediaQuery.removeEventListener('change', callback)
}

function getReducedMotionPreference() {
 return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getServerReducedMotionPreference() {
 return false
}

function easeOutExpo(progress: number) {
 return progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
}

function useCountAnimation(target: number, decimals: number = 0, isVisible: boolean) {
 const prefersReducedMotion = useSyncExternalStore(
  subscribeToReducedMotion,
  getReducedMotionPreference,
  getServerReducedMotionPreference
 )
 const [count, setCount] = useState(0)
 const animationRef = useRef<number | null>(null)
 const startTimeRef = useRef<number | null>(null)
 const animateRef = useRef<(timestamp: number) => void>(() => {})

 const animate = useCallback((timestamp: number) => {
  if (!startTimeRef.current) startTimeRef.current = timestamp
  const elapsed = timestamp - startTimeRef.current
  const duration = 2000
  const progress = Math.min(elapsed / duration, 1)
  const easedProgress = easeOutExpo(progress)

  setCount(Number((target * easedProgress).toFixed(decimals)))

  if (progress < 1) {
   animationRef.current = requestAnimationFrame((nextTimestamp) => animateRef.current(nextTimestamp))
  }
 }, [target, decimals])

 useEffect(() => {
  animateRef.current = animate
  if (!isVisible || prefersReducedMotion) {
   if (animationRef.current !== null) {
    cancelAnimationFrame(animationRef.current)
    animationRef.current = null
   }
   return
  }

  startTimeRef.current = null
  animationRef.current = requestAnimationFrame((timestamp) => animateRef.current(timestamp))

  return () => {
   if (animationRef.current !== null) {
    cancelAnimationFrame(animationRef.current)
    animationRef.current = null
   }
  }
 }, [isVisible, animate, prefersReducedMotion])

 return prefersReducedMotion ? (isVisible ? target : 0) : (isVisible ? count : 0)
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
