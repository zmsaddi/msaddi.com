"use client";

import GoogleMapDynamic from "@/components/ui/google-map-dynamic";

export function MapSection() {
  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <GoogleMapDynamic />
      </div>
    </section>
  );
}
