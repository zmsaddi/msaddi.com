/**
 * Loading skeleton for services page
 *
 * This creates a skeleton UI that mimics the actual services page layout
 * providing a better UX than a blank page or spinner.
 */
export default function ServicesLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Hero skeleton */}
      <div className="bg-canvas-2 py-20">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-4 h-12 w-3/4 animate-pulse rounded-lg bg-line-2" />
            <div className="mb-6 h-6 w-1/2 animate-pulse rounded-lg bg-line-2" />
            <div className="space-y-2">
              <div className="h-4 w-full animate-pulse rounded bg-line-2" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-line-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Services grid skeleton */}
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 md:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-[10px] border border-line bg-card p-6"
            >
              <div className="mb-4 h-16 w-16 rounded-full bg-canvas-2" />
              <div className="mb-3 h-6 w-3/4 rounded bg-canvas-2" />
              <div className="space-y-2">
                <div className="h-4 w-full rounded bg-canvas-2" />
                <div className="h-4 w-5/6 rounded bg-canvas-2" />
                <div className="h-4 w-4/6 rounded bg-canvas-2" />
              </div>
              <div className="mt-4 h-10 w-32 rounded-lg bg-canvas-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
