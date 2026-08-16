type TextHeaderProps = {
  preTitle: string;
  title: string;
  description: string;
};

export function TextHeader({preTitle, title, description}: TextHeaderProps) {
  return (
    <section className="bg-offwhite  text-fake-black px-l-3xl py-3xl">
      <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
        <p className="font-pre-title mb-xs">{preTitle}</p>
        <h2 className="font-header-2-regular mb-m">{title}</h2>
        <p className="font-body-regular text-fake-black">{description}</p>
      </div>
    </section>
  );
}
