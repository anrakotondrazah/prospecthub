'use client'

import { DemoProvider } from '@/components/demo/DemoProvider'
import { DemoSidebar } from '@/components/demo/DemoSidebar'
import { DemoPopup } from '@/components/demo/DemoPopup'
import { ProductTour } from '@/components/demo/ProductTour'
import { DemoActionInterceptor } from '@/components/demo/DemoActionInterceptor'

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <div className="min-h-screen bg-[#F5F7F9] dark:bg-[#0D1117]">
        <DemoSidebar />
        <main className="lg:ml-[260px] p-4 lg:p-6">
          <DemoActionInterceptor>
            {children}
          </DemoActionInterceptor>
        </main>
      </div>
      <DemoPopup />
      <ProductTour />
    </DemoProvider>
  )
}
