import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

/**
 * Dynamically imported Google Map component
 *
 * Benefits:
 * - Reduces initial bundle by ~30KB
 * - Only loads when contact page is visited
 * - Improves performance on other pages
 */
const GoogleMapDynamic = dynamic(
  () => import('@/components/ui/google-map').then((mod) => mod.GoogleMap),
  {
    loading: () => (
      <div className="flex h-[450px] w-full items-center justify-center rounded-xl border border-line bg-canvas-2">
        <div className="text-center">
          <Loader2 className="mx-auto mb-2 h-8 w-8 animate-spin text-steel" />
          <p className="text-sm text-ink-2">Loading map...</p>
        </div>
      </div>
    ),
    ssr: false, // Maps are client-side only
  }
);

export default GoogleMapDynamic;
