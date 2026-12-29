export default function Loading() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="h-8 w-48 bg-muted rounded-[10px] animate-pulse" />
      <div className="bg-card border rounded-[14px] p-6 space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-12 bg-muted rounded-[10px] animate-pulse" />
        ))}
      </div>
    </div>
  )
}
