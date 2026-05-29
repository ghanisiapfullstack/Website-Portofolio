export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-3xl font-bold tracking-tightish text-ink md:text-4xl">
        {title}
        <span className="text-accent">.</span>
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slateGray md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
