'use client'

import * as React from 'react'
import { cn } from '@/lib/utils/cn'

interface TimelineContextValue {
  activeStep: number
  setActiveStep: (step: number) => void
  orientation: 'vertical' | 'horizontal'
}

const TimelineContext = React.createContext<TimelineContextValue | null>(null)

function useTimeline() {
  const context = React.useContext(TimelineContext)
  if (!context) {
    throw new Error('useTimeline must be used within a Timeline')
  }
  return context
}

interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  orientation?: 'vertical' | 'horizontal'
}

const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ className, defaultValue = 0, value, onValueChange, orientation = 'vertical', children, ...props }, ref) => {
    const [uncontrolledStep, setUncontrolledStep] = React.useState(defaultValue)
    const activeStep = value ?? uncontrolledStep

    const setActiveStep = React.useCallback((step: number) => {
      if (value === undefined) {
        setUncontrolledStep(step)
      }
      onValueChange?.(step)
    }, [value, onValueChange])

    return (
      <TimelineContext.Provider value={{ activeStep, setActiveStep, orientation }}>
        <div
          ref={ref}
          data-orientation={orientation}
          className={cn(
            'group/timeline',
            orientation === 'vertical' && 'flex flex-col',
            orientation === 'horizontal' && 'flex flex-row',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TimelineContext.Provider>
    )
  }
)
Timeline.displayName = 'Timeline'

interface TimelineItemProps extends React.HTMLAttributes<HTMLDivElement> {
  step: number
}

const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ className, step, children, ...props }, ref) => {
    const { activeStep, setActiveStep } = useTimeline()
    const isActive = activeStep === step
    const isCompleted = activeStep > step

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-pressed={isActive}
        data-state={isActive ? 'active' : isCompleted ? 'completed' : 'inactive'}
        data-step={step}
        className={cn(
          'group/item relative flex gap-4 pb-8 last:pb-0 cursor-pointer',
          'group-data-[orientation=vertical]/timeline:flex-row',
          'group-data-[orientation=horizontal]/timeline:flex-col',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 rounded-lg',
          className
        )}
        onClick={() => setActiveStep(step)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setActiveStep(step)
          }
        }}
        {...props}
      >
        {children}
      </div>
    )
  }
)
TimelineItem.displayName = 'TimelineItem'

const TimelineHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center gap-4', className)}
      {...props}
    >
      {children}
    </div>
  )
)
TimelineHeader.displayName = 'TimelineHeader'

const TimelineSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'absolute w-0.5 bg-border',
        'group-data-[orientation=vertical]/timeline:left-[7px] group-data-[orientation=vertical]/timeline:top-4 group-data-[orientation=vertical]/timeline:bottom-0',
        'group-last/item:hidden',
        className
      )}
      {...props}
    />
  )
)
TimelineSeparator.displayName = 'TimelineSeparator'

const TimelineIndicator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
        'bg-[#7C3AED] ring-4 ring-[#7C3AED]/20',
        'group-data-[state=active]/item:scale-125 group-data-[state=active]/item:ring-[#7C3AED]/30',
        'transition-all duration-200',
        className
      )}
      {...props}
    />
  )
)
TimelineIndicator.displayName = 'TimelineIndicator'

const TimelineDate = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'text-sm font-bold transition-colors',
        'group-data-[state=active]/item:text-[#7C3AED]',
        'group-data-[state=inactive]/item:text-muted-foreground',
        'group-data-[state=completed]/item:text-[#7C3AED]/70',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
TimelineDate.displayName = 'TimelineDate'

const TimelineTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h4
      ref={ref}
      className={cn(
        'font-semibold leading-none tracking-tight transition-colors',
        'group-data-[state=active]/item:text-foreground',
        'group-data-[state=inactive]/item:text-muted-foreground',
        'group-data-[state=completed]/item:text-foreground',
        className
      )}
      {...props}
    >
      {children}
    </h4>
  )
)
TimelineTitle.displayName = 'TimelineTitle'

const TimelineContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'text-sm transition-colors',
        'group-data-[state=active]/item:text-foreground',
        'group-data-[state=inactive]/item:text-muted-foreground',
        'group-data-[state=completed]/item:text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
TimelineContent.displayName = 'TimelineContent'

export {
  Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineSeparator,
  TimelineIndicator,
  TimelineDate,
  TimelineTitle,
  TimelineContent,
}
