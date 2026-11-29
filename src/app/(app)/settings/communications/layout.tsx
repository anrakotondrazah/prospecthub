'use client'

import { ReactNode } from 'react'

interface CommunicationsLayoutProps {
  children: ReactNode
}

export default function CommunicationsLayout({ children }: CommunicationsLayoutProps) {
  return <>{children}</>
}
