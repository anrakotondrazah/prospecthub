'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[App Error]', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFBFC] dark:bg-[#0D1117] p-4">
      <div className="max-w-md w-full bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#FEF3F2] dark:bg-[#B42318]/10 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-[#B42318]" aria-hidden="true" />
        </div>

        <h1 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Une erreur est survenue
        </h1>

        <p className="text-[#4E525A] dark:text-[#8B949E] mb-6">
          Nous sommes desoles, quelque chose s&apos;est mal passe. Veuillez reessayer.
        </p>

        {error.digest && (
          <p className="text-xs text-[#6E7781] dark:text-[#6E7781] mb-6 font-mono">
            Code erreur: {error.digest}
          </p>
        )}

        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-[10px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2"
          >
            <RefreshCw className="w-4 h-4" />
            Reessayer
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#F3F4F6] dark:bg-[#21262D] hover:bg-[#E5E7EB] dark:hover:bg-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] rounded-[10px] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2"
          >
            <Home className="w-4 h-4" />
            Accueil
          </Link>
        </div>
      </div>
    </div>
  )
}
