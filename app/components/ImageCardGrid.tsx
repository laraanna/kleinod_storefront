import {Image} from '@shopify/hydrogen';

export type ImageCardItem = {
  src: string;
  alt?: string;
  title: string;
  description: string;
};

type ImageCardGridProps = {
  items: ImageCardItem[];
};

export function ImageCardGrid({items}: ImageCardGridProps) {
  return (
    <div className="grid w-full grid-cols-1 min-[45em]:grid-cols-3 gap-l-xl">
      {items.map((item) => (
        <article key={item.title} className="flex flex-col text-fake-black">
          <div className="relative mb-m aspect-[5/4] w-full overflow-hidden min-[45em]:aspect-[4/5]">
            <Image
              src={item.src}
              alt={item.alt || item.title}
              aspectRatio="4/5"
              sizes="(min-width: 45em) 33vw, 100vw"
              className="absolute top-0 left-0 h-full w-full object-cover"
            />
          </div>
          <p className="font-pre-title mb-xs">{item.title}</p>
          <p className="font-body-regular">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
