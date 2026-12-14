'use client'

import { Loader } from '@/components/ui/Loader'

export default function ReportsLoading() {
 return (
  <div className="space-y-6" role="status" aria-live="polite" aria-busy="true">
   <span className="sr-only">Chargement des rapports...</span>
   <div className="space-y-6" aria-hidden="true">
   {/* Header skeleton */}
   <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div>
     <div className="h-8 w-32 bg-muted rounded-[10px] animate-pulse motion-reduce:animate-none" />
     <div className="h-4 w-48 bg-muted rounded-[10px] animate-pulse motion-reduce:animate-none mt-2" />
    </div>
    <div className="flex flex-wrap items-center gap-3">
     <div className="flex flex-wrap gap-2">
      {[1, 2, 3, 4, 5].map((i) => (
       <div key={i} className="h-9 w-16 sm:w-20 bg-muted rounded-[10px] animate-pulse motion-reduce:animate-none" />
      ))}
     </div>
     <div className="h-10 w-10 bg-muted rounded-full animate-pulse motion-reduce:animate-none" />
    </div>
   </div>

   {/* Loader center */}
   <div className="flex items-center justify-center py-20">
    <Loader size="lg" />
   </div>

   {/* Stats cards skeleton */}
   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
    {[1, 2, 3, 4, 5, 6].map((i) => (
     <div key={i} className="bg-card border border-border rounded-[14px] p-4 h-24 animate-pulse motion-reduce:animate-none">
      <div className="h-4 w-20 bg-muted rounded mb-2" />
      <div className="h-6 w-16 bg-muted rounded" />
     </div>
    ))}
   </div>

   {/* Chart skeletons */}
   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {[1, 2].map((i) => (
     <div key={i} className="bg-card border border-border rounded-[14px] p-6 h-[340px] animate-pulse motion-reduce:animate-none">
      <div className="h-6 w-40 bg-muted rounded mb-6" />
      <div className="h-[260px] bg-muted/50 rounded-[10px]" />
     </div>
    ))}
   </div>
   </div>
  </div>
 )
}
