import {useState} from 'react';
import {Image} from '@shopify/hydrogen';

export type AccordionItem = {
  preTitle: string;
  description: string;
};

type ImageAccordionSplitProps = {
  src: string;
  alt?: string;
  title: string;
  items: AccordionItem[];
};

export function ImageAccordionSplit({
  src,
  alt = '',
  title,
  items,
}: ImageAccordionSplitProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="flex w-full flex-col bg-bg-black text-offwhite min-[45em]:flex-row">
      <div className="relative aspect-[5/4] w-full shrink-0 overflow-hidden min-[45em]:aspect-[4/5] min-[45em]:w-1/2">
        <Image
          src={src}
          alt={alt}
          aspectRatio="4/5"
          sizes="(min-width: 45em) 50vw, 100vw"
          className="absolute top-0 left-0 h-full w-full object-cover"
        />
      </div>

      <div className="flex w-full flex-col justify-center px-l py-3xl min-[45em]:w-1/2 min-[45em]:px-l-3xl">
        <h2 className="font-header-2-regular mb-xl text-left">{title}</h2>

        <div>
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.preTitle}
                className="border-t border-offwhite last:border-b"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-m py-m text-left text-offwhite"
                  aria-expanded={isOpen}
                >
                  <span className="font-pre-title-small">{item.preTitle}</span>
                  <span className="font-pre-title shrink-0" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="font-body-regular-small pb-m pr-xl text-left text-offwhite">
                    {item.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
