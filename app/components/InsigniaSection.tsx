import logoVisual from '~/assets/logo-visual-icon.svg';

type InsigniaSectionProps = {
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function InsigniaSection({
  title,
  description,
  imageSrc = logoVisual,
  imageAlt = 'Atelier Kleinod insignia',
}: InsigniaSectionProps) {
  return (
    <section className="flex w-full flex-col gap-2xl bg-bg-black px-l-3xl py-3xl text-offwhite min-[45em]:flex-row min-[45em]:items-stretch min-[45em]:gap-0 min-[45em]:px-0 min-[45em]:py-0">
      <div className="flex w-full flex-col justify-center min-[45em]:w-1/2 min-[45em]:px-l-3xl min-[45em]:py-3xl">
        <h2 className="font-header-2-regular mb-m max-w-[28rem]">{title}</h2>
        <p className="font-body-regular max-w-[28rem]">{description}</p>
      </div>
      <div className="flex w-full items-center justify-center min-[45em]:w-1/2 min-[45em]:py-3xl">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-auto w-[8.5rem] min-[45em]:w-[9rem]"
        />
      </div>
    </section>
  );
}
