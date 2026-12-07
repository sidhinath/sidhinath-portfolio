export default function SectionHeader({ eyebrow, title, titleId }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">
        <span aria-hidden="true" className="h-px w-8 bg-cyan-400/60" />
        {eyebrow}
      </p>

      <h2
        id={titleId}
        className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
    </div>
  );
}
