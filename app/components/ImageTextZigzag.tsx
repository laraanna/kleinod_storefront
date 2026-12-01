import {Image} from '@shopify/hydrogen';
import {Trans} from 'react-i18next';

export type ImageTextZigzagItem = {
  src: string;
  alt?: string;
  title: string;
  description: string;
};

type ImageTextZigzagProps = {
  items: ImageTextZigzagItem[];
};

export function ImageTextZigzag({items}: ImageTextZigzagProps) {
  return (
    <section className="w-full bg-[#F1EFEA] text-fake-black">
      {items.map((item, index) => {
        const imageOnLeft = index % 2 === 1;

        return (
          <div
            key={`${item.src}-${item.title}`}
            className={`flex w-full flex-col-reverse min-[45em]:flex-row ${
              imageOnLeft ? 'min-[45em]:flex-row-reverse' : ''
            }`}
          >
            <div className="flex w-full flex-col justify-center bg-[#F1EFEA] px-l-3xl py-3xl min-[45em]:aspect-[5/4] min-[45em]:w-1/2">
              <h3 className="font-header-2-regular mb-m max-w-[22rem]">
                <Trans
                  defaults={item.title}
                  components={{italic: <em className="italic" />}}
                />
              </h3>
              <p className="font-body-regular max-w-[28rem]">
                {item.description}
              </p>
            </div>
            <div className="relative aspect-[5/4] w-full overflow-hidden min-[45em]:w-1/2">
              <Image
                src={item.src}
                alt={item.alt || ''}
                aspectRatio="5/4"
                sizes="(min-width: 45em) 50vw, 100vw"
                className="absolute top-0 left-0 h-full w-full object-cover"
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
