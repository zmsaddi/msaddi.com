/**
 * Loading skeleton for contact page
 */
export default function ContactLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Hero skeleton */}
      <div className="bg-canvas-2 py-20">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-12 w-1/2 animate-pulse rounded-lg bg-line-2" />
            <div className="mx-auto h-6 w-2/3 animate-pulse rounded-lg bg-line-2" />
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 md:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Form skeleton */}
          <div className="space-y-6">
            <div className="h-12 animate-pulse rounded-lg bg-canvas-2" />
            <div className="h-12 animate-pulse rounded-lg bg-canvas-2" />
            <div className="h-12 animate-pulse rounded-lg bg-canvas-2" />
            <div className="h-32 animate-pulse rounded-lg bg-canvas-2" />
            <div className="h-12 w-32 animate-pulse rounded-lg bg-steel/20" />
          </div>

          {/* Contact info skeleton */}
          <div className="space-y-6">
            <div className="animate-pulse rounded-[10px] border border-line bg-card p-6">
              <div className="mb-4 h-6 w-1/3 rounded bg-canvas-2" />
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-canvas-2" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-1/3 rounded bg-canvas-2" />
                      <div className="h-4 w-2/3 rounded bg-canvas-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map skeleton */}
            <div className="aspect-video animate-pulse rounded-xl bg-canvas-2" />
          </div>
        </div>
      </div>
    </div>
  );
}
