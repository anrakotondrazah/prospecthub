'use client'

import { motion, useReducedMotion } from 'framer-motion'

type MascotType =
  | 'legal'
  | 'privacy'
  | 'about'
  | 'careers'
  | 'docs'
  | 'faq'
  | 'help'
  | 'status'
  | 'contact'
  | 'changelog'
  | 'features'
  | 'pricing'
  | 'newsletter'
  | 'security'
  | 'accessibility'
  | 'cookies'

interface MascotProps {
  type: MascotType
  size?: 'sm' | 'md' | 'lg' | 'xl'
  position?: 'left' | 'right'
  className?: string
  animate?: boolean
}

const mascotIcons: Record<MascotType, { icon: string; color: string; bgColor: string }> = {
  legal: {
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
    color: '#7C3AED',
    bgColor: '#F3E8FF',
  },
  privacy: {
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    color: '#059669',
    bgColor: '#D1FAE5',
  },
  about: {
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    color: '#2563EB',
    bgColor: '#DBEAFE',
  },
  careers: {
    icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    color: '#DC2626',
    bgColor: '#FEE2E2',
  },
  docs: {
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    color: '#7C3AED',
    bgColor: '#F3E8FF',
  },
  faq: {
    icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
  },
  help: {
    icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z',
    color: '#0891B2',
    bgColor: '#CFFAFE',
  },
  status: {
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    color: '#059669',
    bgColor: '#D1FAE5',
  },
  contact: {
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    color: '#7C3AED',
    bgColor: '#F3E8FF',
  },
  changelog: {
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
  },
  features: {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    color: '#7C3AED',
    bgColor: '#F3E8FF',
  },
  pricing: {
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    color: '#059669',
    bgColor: '#D1FAE5',
  },
  newsletter: {
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    color: '#EC4899',
    bgColor: '#FCE7F3',
  },
  security: {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    color: '#059669',
    bgColor: '#D1FAE5',
  },
  accessibility: {
    icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    color: '#2563EB',
    bgColor: '#DBEAFE',
  },
  cookies: {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    color: '#F59E0B',
    bgColor: '#FEF3C7',
  },
}

const sizeClasses = {
  sm: 'w-16 h-16',
  md: 'w-24 h-24',
  lg: 'w-32 h-32',
  xl: 'w-40 h-40',
}

const iconSizes = {
  sm: 32,
  md: 48,
  lg: 64,
  xl: 80,
}

export function Mascot({
  type,
  size = 'md',
  position = 'left',
  className = '',
  animate = true
}: MascotProps) {
  const mascot = mascotIcons[type]
  const prefersReducedMotion = useReducedMotion()

  // Respect prefers-reduced-motion: disable infinite animation
  const shouldAnimate = animate && !prefersReducedMotion

  return (
    <motion.div
      className={`flex-shrink-0 ${position === 'right' ? 'order-last' : ''} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={shouldAnimate ? { opacity: 1, scale: 1, y: [0, -8, 0] } : { opacity: 1, scale: 1 }}
      transition={shouldAnimate ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.5 }}
    >
      <div
        className={`${sizeClasses[size]} rounded-[20px] flex items-center justify-center shadow-lg`}
        style={{ backgroundColor: mascot.bgColor }}
      >
        <svg
          width={iconSizes[size]}
          height={iconSizes[size]}
          viewBox="0 0 24 24"
          fill="none"
          stroke={mascot.color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={mascot.icon} />
        </svg>
      </div>
    </motion.div>
  )
}

// Layout component for pages with mascot
interface MascotPageLayoutProps {
  type: MascotType
  title: string
  children: React.ReactNode
  mascotSize?: 'sm' | 'md' | 'lg'
}

export function MascotPageLayout({
  type,
  title,
  children,
  mascotSize = 'lg'
}: MascotPageLayoutProps) {
  return (
    <div className="flex flex-col md:flex-row items-start gap-8">
      <Mascot type={type} size={mascotSize} position="left" />
      <div className="flex-1 min-w-0">
        <h1 className="text-[36px] sm:text-[48px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-8">
          {title}
        </h1>
        {children}
      </div>
    </div>
  )
}
