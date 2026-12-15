import { PlusIcon } from "@/components/ui/icons";
import { faqs } from "@/lib/site";

export function FaqList({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div className="border-t border-current/25">
      {items.map((item) => (
        <details
          key={item.question}
          data-reveal
          className="group border-b border-current/25 py-5"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <h3 className="display-face max-w-2xl text-[clamp(1.5rem,2.4vw,2.1rem)]">
              {item.question}
            </h3>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-current transition-transform duration-300 group-open:rotate-45">
              <PlusIcon className="h-4 w-4" />
            </span>
          </summary>
          <p data-faq-panel className="mt-4 max-w-2xl text-base leading-7 opacity-75">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
