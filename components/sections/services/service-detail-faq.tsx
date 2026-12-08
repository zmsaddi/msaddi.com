import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface ServiceDetailFAQProps {
  title: string;
  items: FaqItem[];
}

// Server-rendered FAQ section. Uses native <details>/<summary> so the questions
// and answers are always in the server HTML (no JS required) — this is what
// search engines and AI answer engines read and cite, and it is the visible
// counterpart to the FAQPage JSON-LD emitted on the service page.
export function ServiceDetailFAQ({ title, items }: ServiceDetailFAQProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-custom max-w-3xl">
        <h2 className="text-responsive-3xl font-heading font-bold text-text-primary mb-8 text-center">
          {title}
        </h2>

        <div className="space-y-4">
          {items.map((item, i) => (
            <details
              key={i}
              className="group rounded-2xl bg-surface-white border border-outline overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 lg:p-6 text-responsive-lg font-heading font-semibold text-text-primary transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown className="w-5 h-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 lg:px-6 lg:pb-6 text-responsive-base text-text-secondary leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
