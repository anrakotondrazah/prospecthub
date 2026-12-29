'use client'

import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const buttonVariants = cva(
 'inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
 {
  variants: {
   variant: {
    primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-sm hover:shadow-md active:scale-[0.98]',
    secondary: 'bg-background dark:bg-[var(--card)] text-muted-foreground dark:text-[var(--card-foreground)] hover:bg-[var(--muted)] dark:hover:bg-[var(--muted)] border border-[var(--border)] shadow-sm hover:shadow',
    outline: 'border border-[var(--border)] bg-transparent text-muted-foreground dark:text-[var(--card-foreground)] hover:bg-[var(--muted)] dark:hover:bg-[var(--card)] shadow-sm',
    ghost: 'bg-transparent text-muted-foreground dark:text-[var(--card-foreground)] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] active:bg-black/[0.08] dark:active:bg-white/[0.08]',
    link: 'text-[var(--color-primary)] underline-offset-4 hover:underline',
    destructive: 'bg-[var(--color-error)] text-white hover:bg-[#991B1B] shadow-sm hover:shadow-md active:scale-[0.98]',
    glass: 'bg-background dark:bg-[var(--card)] border border-[var(--border)] text-foreground dark:text-[var(--card-foreground)] hover:bg-[var(--muted)] dark:hover:bg-[var(--muted)] shadow-sm hover:shadow active:scale-[0.98]',
   },
   size: {
    sm: 'h-9 px-3 text-sm',
    md: 'h-[42px] px-4 text-sm',
    lg: 'h-12 px-6 text-base',
    icon: 'h-10 w-10',
   },
  },
  defaultVariants: {
   variant: 'primary',
   size: 'md',
  },
 }
)

export interface ButtonProps
 extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
 isLoading?: boolean
 loadingText?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
 ({ className, variant, size, isLoading, loadingText, children, ...props }, ref) => {
  return (
   <button
    className={cn(buttonVariants({ variant, size, className }))}
    ref={ref}
    disabled={isLoading || props.disabled}
    aria-busy={isLoading}
    {...props}
   >
    {isLoading && (
     <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true">
      <circle
       className="opacity-25"
       cx="12"
       cy="12"
       r="10"
       stroke="currentColor"
       strokeWidth="4"
      />
      <path
       className="opacity-75"
       fill="currentColor"
       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
     </svg>
    )}
    {isLoading && loadingText ? loadingText : children}
   </button>
  )
 }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
