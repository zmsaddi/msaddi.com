// Shared catalog data for the service "product" cards.
// Used by both the home ServicesSection and the services-page ServiceGrid
// so the two stay visually and structurally identical.

export const CONTACT_PHONE = "963944244604";

export type ServiceCardData = {
  id: string;
  slug: string;
  /** key under the `services.services` namespace */
  titleKey: string;
  descKey: string;
  image: string;
  /** compact, language-neutral technical specs shown as chips */
  specs: string[];
};

export const SERVICES: ServiceCardData[] = [
  {
    id: "laser",
    slug: "laser-cutting",
    titleKey: "laserCutting.title",
    descKey: "laserCutting.description",
    image: "/images/demo/service-laser-cutting-demo.webp",
    specs: ["40mm", "6000×2500mm", "±0.1mm", "Fiber"],
  },
  {
    id: "bending",
    slug: "cnc-bending",
    titleKey: "bending.title",
    descKey: "bending.description",
    image: "/images/demo/service-cnc-bending-demo.webp",
    specs: ["135T", "3200mm", "±0.5°"],
  },
  {
    id: "flanging",
    slug: "flanging-dishing",
    titleKey: "flanging.title",
    descKey: "flanging.description",
    image: "/images/demo/service-flanging-dishing-demo.webp",
    specs: ["Ø2000mm", "1–10mm", "30°–180°"],
  },
  {
    id: "custom",
    slug: "custom-fabrication",
    titleKey: "customFabrication.title",
    descKey: "customFabrication.description",
    image: "/images/demo/service-custom-fabrication-demo.webp",
    specs: ["Cut", "Bend", "Weld", "Finish"],
  },
];
