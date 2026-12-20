'use client'

import { DemoProvider } from '@/components/demo/DemoProvider'
import { DemoSidebar } from '@/components/demo/DemoSidebar'
import { DemoPopup } from '@/components/demo/DemoPopup'
import { ProductTour } from '@/components/demo/ProductTour'

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <div className="flex min-h-screen bg-[#F5F7F9] dark:bg-[#0D1117]">
        <DemoSidebar />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
      <DemoPopup />
      <ProductTour />
    </DemoProvider>
  )
}
