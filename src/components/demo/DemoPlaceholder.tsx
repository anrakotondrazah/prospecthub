'use client'

import Link from 'next/link'
import { useDemo } from './DemoProvider'

interface DemoPlaceholderProps {
  title: string
  description: string
  icon: string
  features?: string[]
}

export function DemoPlaceholder({ title, description, icon, features = [] }: DemoPlaceholderProps) {
  const { triggerAction } = useDemo()

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 bg-[#7C3AED]/10 rounded-[14px] flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">{title}</h1>
        <p className="text-[#4E525A] dark:text-[#8B949E]">{description}</p>
      </div>

      {features.length > 0 && (
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 mb-6">
          <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Fonctionnalites incluses</h2>
          <ul className="space-y-3">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-[#4E525A] dark:text-[#8B949E]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] p-6 text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre compte gratuit pour acceder a toutes les fonctionnalites
        </p>
        <div className="flex justify-center gap-3">
          <Link
            href="/auth/register"
            className="px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
          >
            Creer un compte gratuit
          </Link>
          <button
            onClick={() => triggerAction('demo_tour')}
            data-demo-safe
            className="px-6 py-2.5 text-sm font-medium text-[#7C3AED] border border-[#7C3AED] rounded-[10px] hover:bg-[#7C3AED]/5 transition-colors"
          >
            Voir la demo
          </button>
        </div>
      </div>
    </div>
  )
}
