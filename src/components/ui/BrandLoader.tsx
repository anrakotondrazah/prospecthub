'use client'

import { cn } from '@/lib/utils/cn'

type LoaderVariant = 'orbit' | 'pulse' | 'glow' | 'breathe' | 'reveal' | 'spin'
type LoaderSize = 'sm' | 'md' | 'lg' | 'xl'
type LoaderColor = 'primary' | 'brand' | 'success' | 'error'

interface BrandLoaderProps {
 variant?: LoaderVariant
 size?: LoaderSize
 color?: LoaderColor
 className?: string
}

const SIZE_MAP = {
 sm: 24,
 md: 40,
 lg: 64,
 xl: 96,
}

// Utilise getComputedStyle au runtime pour récupérer les vraies valeurs CSS
function getColorValue(color: LoaderColor): string {
 if (typeof window === 'undefined') {
  // Fallback SSR
  const fallbackMap = {
   primary: '#7C3AED',
   brand: '#7C3AED',
   success: '#147A3A',
   error: '#B42318',
  }
  return fallbackMap[color]
 }

 const root = document.documentElement
 const style = getComputedStyle(root)

 switch (color) {
  case 'primary':
  case 'brand':
   return style.getPropertyValue('--color-primary').trim() || '#7C3AED'
  case 'success':
   return style.getPropertyValue('--color-success').trim() || '#147A3A'
  case 'error':
   return style.getPropertyValue('--color-error').trim() || '#B42318'
  default:
   return '#7C3AED'
 }
}

export function BrandLoader({
 variant = 'orbit',
 size = 'md',
 color = 'brand',
 className,
}: BrandLoaderProps) {
 const sizeValue = SIZE_MAP[size]
 const strokeColor = getColorValue(color)

 return (
  <div
   className={cn('relative inline-flex items-center justify-center', className)}
   style={{ width: sizeValue, height: sizeValue }}
   role="status"
   aria-label="Chargement"
  >
   <svg 
    viewBox="0 0 256 256"
    className={cn('w-full h-full', `loader-${variant}`)}
    fill="none"
    aria-hidden="true">
    {/* Grand cercle */}
    <circle
     className="big-circle"
     cx="104"
     cy="128"
     r="88"
     stroke={strokeColor}
     strokeWidth="14"
     fill="none"
    />
    {/* Petit cercle */}
    <circle
     className="small-circle"
     cx="192"
     cy="128"
     r="52"
     stroke={strokeColor}
     strokeWidth="12"
     fill="none"
    />
   </svg>
   <style jsx>{`
    /* Orbit - le petit cercle orbite autour du grand */
    .loader-orbit .small-circle {
     transform-origin: 104px 128px;
     animation: orbit 2s linear infinite;
    }
    @keyframes orbit {
     from { transform: rotate(0deg); }
     to { transform: rotate(360deg); }
    }

    /* Pulse - scaling subtil */
    .loader-pulse .big-circle,
    .loader-pulse .small-circle {
     transform-origin: center;
     animation: pulse 2s ease-in-out infinite;
    }
    .loader-pulse .small-circle {
     animation-delay: 0.3s;
    }
    @keyframes pulse {
     0%, 100% { transform: scale(1); opacity: 1; }
     50% { transform: scale(1.05); opacity: 0.7; }
    }

    /* Glow - halo lumineux */
    .loader-glow .big-circle,
    .loader-glow .small-circle {
     animation: glow 2s ease-in-out infinite;
    }
    .loader-glow .small-circle {
     animation-delay: 0.5s;
    }
    @keyframes glow {
     0%, 100% { filter: drop-shadow(0 0 4px rgba(124, 58, 237, 0.3)); }
     50% { filter: drop-shadow(0 0 16px rgba(124, 58, 237, 0.8)); }
    }

    /* Breathe - epaisseur variable */
    .loader-breathe .big-circle {
     animation: breathe-big 3s ease-in-out infinite;
    }
    .loader-breathe .small-circle {
     animation: breathe-small 3s ease-in-out infinite;
    }
    @keyframes breathe-big {
     0%, 100% { stroke-width: 14; }
     50% { stroke-width: 20; }
    }
    @keyframes breathe-small {
     0%, 100% { stroke-width: 12; }
     50% { stroke-width: 18; }
    }

    /* Reveal - apparition progressive */
    .loader-reveal .big-circle {
     stroke-dasharray: 553;
     animation: reveal-big 2s ease-out infinite;
    }
    .loader-reveal .small-circle {
     stroke-dasharray: 327;
     animation: reveal-small 2s ease-out infinite;
    }
    @keyframes reveal-big {
     0% { stroke-dashoffset: 553; }
     50%, 100% { stroke-dashoffset: 0; }
    }
    @keyframes reveal-small {
     0%, 40% { stroke-dashoffset: 327; }
     80%, 100% { stroke-dashoffset: 0; }
    }

    /* Spin - rotation avec arc visible */
    .loader-spin .small-circle {
     stroke-dasharray: 245 82;
     transform-origin: 192px 128px;
     animation: spin 1s linear infinite;
    }
    @keyframes spin {
     from { transform: rotate(0deg); }
     to { transform: rotate(360deg); }
    }
   `}</style>
   <span className="sr-only">Chargement...</span>
  </div>
 )
}

// Variante pleine page
export function BrandPageLoader({ variant = 'orbit' }: { variant?: LoaderVariant }) {
 return (
  <div className="flex items-center justify-center min-h-[60vh]" role="status">
   <BrandLoader variant={variant} size="xl" />
  </div>
 )
}

// Variante inline avec texte
export function BrandInlineLoader({ 
 text = 'Chargement...', 
 variant = 'pulse' 
}: { 
 text?: string
 variant?: LoaderVariant 
}) {
 return (
  <div className="flex items-center gap-3">
   <BrandLoader variant={variant} size="sm" />
   <span className="text-sm text-muted-foreground">{text}</span>
  </div>
 )
}
