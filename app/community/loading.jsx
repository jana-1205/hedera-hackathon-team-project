// app/community/loading.jsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-muted rounded-full animate-pulse"></div>
            <div>
              <div className="h-8 bg-muted rounded animate-pulse w-32 mb-2"></div>
              <div className="h-4 bg-muted rounded animate-pulse w-48"></div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="h-10 bg-muted rounded animate-pulse w-64"></div>
            <div className="flex gap-2">
              <div className="h-10 bg-muted rounded animate-pulse w-24"></div>
              <div className="h-10 bg-muted rounded animate-pulse w-32"></div>
            </div>
          </div>
        </div>

        {/* Tabs Skeleton */}
        <div className="h-12 bg-muted rounded animate-pulse mb-6"></div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Leaderboard */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-card rounded-lg border p-6">
              <div className="h-6 bg-muted rounded animate-pulse w-40 mb-6"></div>
              
              {/* Podium Skeleton */}
              <div className="flex justify-center items-end gap-4 mb-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="text-center flex-1">
                    <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-2 animate-pulse"></div>
                    <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-2 animate-pulse"></div>
                    <div className="h-4 bg-muted rounded animate-pulse w-20 mx-auto mb-1"></div>
                    <div className="h-3 bg-muted rounded animate-pulse w-16 mx-auto mb-2"></div>
                    <div className="h-6 bg-muted rounded animate-pulse w-16 mx-auto"></div>
                  </div>
                ))}
              </div>

              {/* Leaderboard List Skeleton */}
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 animate-pulse">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-muted rounded-full"></div>
                      <div className="w-10 h-10 bg-muted rounded-full"></div>
                      <div>
                        <div className="h-4 bg-muted rounded w-24 mb-1"></div>
                        <div className="h-3 bg-muted rounded w-16"></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="h-4 bg-muted rounded w-16 mb-1"></div>
                      <div className="h-3 bg-muted rounded w-12"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg border p-6">
                <div className="h-6 bg-muted rounded animate-pulse w-32 mb-4"></div>
                <div className="space-y-3">
                  {[...Array(3)].map((_, j) => (
                    <div key={j} className="flex items-center justify-between">
                      <div className="h-4 bg-muted rounded w-24"></div>
                      <div className="h-4 bg-muted rounded w-12"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}