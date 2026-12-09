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
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 md:px-8 lg:px-12">
        <h2 className="mb-10 text-center text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl md:text-5xl">
          {title}
        </h2>

        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group overflow-hidden rounded-[10px] border border-line bg-card shadow-[0_1px_2px_rgba(22,25,29,0.04)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-bold text-ink transition-colors hover:text-steel lg:p-6 [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-steel transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 leading-relaxed text-ink-2 lg:px-6 lg:pb-6">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
