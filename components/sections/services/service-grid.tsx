"use client";

import { ServiceCard } from "./service-card";
import { SERVICES } from "./services-data";

export function ServiceGrid() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        {/* Catalog grid: 1 col mobile, 2 col tablet+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
