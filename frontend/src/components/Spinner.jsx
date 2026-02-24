export default function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-2',
  }
  return (
    <div className={`${sizes[size]} border-sand border-t-stone rounded-full animate-spin ${className}`} />
  )
}

export function PageSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-sand border-t-stone rounded-full animate-spin mx-auto" />
        <p className="mt-4 font-body text-sm text-stone tracking-widest uppercase">Loading...</p>
      </div>
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-sand/40 shimmer-bg" />
      <div className="mt-3 space-y-2">
        <div className="h-4 bg-sand/40 shimmer-bg rounded w-3/4" />
        <div className="h-3 bg-sand/40 shimmer-bg rounded w-1/4" />
      </div>
    </div>
  )
}
