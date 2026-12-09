"use client";

import { ServiceCard } from "./service-card";
import { SERVICES } from "./services-data";

export function ServiceGrid() {
  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
