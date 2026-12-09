import { Loader2 } from 'lucide-react';

/**
 * Loading UI for the root page
 *
 * This displays while the main page is loading.
 * Uses a simple spinner with the brand color.
 */
export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-steel" />
        <p className="text-sm text-ink-2">Loading...</p>
      </div>
    </div>
  );
}
