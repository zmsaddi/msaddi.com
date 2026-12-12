// Shared catalog data for the service "product" cards.
// Used by both the home ServicesSection and the services-page ServiceGrid
// so the two stay visually and structurally identical.

export const CONTACT_PHONE = "963944244604";

export type ServiceSpecChip =
  | { kind: "num"; value: string }
  | { kind: "label"; key: "fiber" | "cut" | "bend" | "weld" | "finish" };

export type ServiceCardData = {
  id: string;
  slug: string;
  /** key under the `services.services` namespace */
  titleKey: string;
  descKey: string;
  image: string;
  /** technical specs & localized operation chips */
  specs: ServiceSpecChip[];
};

export const SERVICES: ServiceCardData[] = [
  {
    id: "laser",
    slug: "laser-cutting",
    titleKey: "laserCutting.title",
    descKey: "laserCutting.description",
    image: "/images/demo/service-laser-cutting-demo.webp",
    specs: [
      { kind: "num", value: "40mm" },
      { kind: "num", value: "6000×2500mm" },
      { kind: "num", value: "±0.1mm" },
      { kind: "label", key: "fiber" },
    ],
  },
  {
    id: "bending",
    slug: "cnc-bending",
    titleKey: "bending.title",
    descKey: "bending.description",
    image: "/images/demo/service-cnc-bending-demo.webp",
    specs: [
      { kind: "num", value: "135T" },
      { kind: "num", value: "3200mm" },
      { kind: "num", value: "±0.5°" },
    ],
  },
  {
    id: "flanging",
    slug: "flanging-dishing",
    titleKey: "flanging.title",
    descKey: "flanging.description",
    image: "/images/demo/service-flanging-dishing-demo.webp",
    specs: [
      { kind: "num", value: "Ø2000mm" },
      { kind: "num", value: "1–10mm" },
      { kind: "num", value: "30°–180°" },
    ],
  },
  {
    id: "custom",
    slug: "custom-fabrication",
    titleKey: "customFabrication.title",
    descKey: "customFabrication.description",
    image: "/images/demo/service-custom-fabrication-demo.webp",
    specs: [
      { kind: "label", key: "cut" },
      { kind: "label", key: "bend" },
      { kind: "label", key: "weld" },
      { kind: "label", key: "finish" },
    ],
  },
];
