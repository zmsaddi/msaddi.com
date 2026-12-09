/**
 * Loading skeleton for about page
 */
export default function AboutLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Hero skeleton */}
      <div className="bg-canvas-2 py-20">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-12 w-2/3 animate-pulse rounded-lg bg-line-2" />
            <div className="mx-auto h-6 w-1/2 animate-pulse rounded-lg bg-line-2" />
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 md:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="aspect-video animate-pulse rounded-xl bg-canvas-2" />

          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded bg-canvas-2" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-canvas-2" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-canvas-2" />
              <div className="h-4 w-4/6 animate-pulse rounded bg-canvas-2" />
            </div>
          </div>
        </div>

        {/* Values grid skeleton */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-canvas-2" />
              <div className="mx-auto mb-2 h-6 w-2/3 rounded bg-canvas-2" />
              <div className="h-4 w-full rounded bg-canvas-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
