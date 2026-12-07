import { ChevronDownIcon } from "./Icons.jsx";

/**
 * Shared "View More / Show Less" toggle button for expandable card grids.
 */
export default function ExpandToggleButton({
  expanded,
  onToggle,
  controlsId,
  moreLabel,
  lessLabel = "Show Less",
  hiddenCount,
  ariaLabelMore,
  ariaLabelLess,
}) {
  return (
    <div className="mt-10 flex justify-center sm:mt-12">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={controlsId}
        aria-label={expanded ? ariaLabelLess : ariaLabelMore}
        className="group inline-flex min-h-[3.1rem] items-center justify-center gap-2.5 rounded-xl border border-cyan-400/35 bg-white/[0.03] px-6 text-[0.9375rem] font-semibold text-slate-100 backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-400/[0.08] hover:text-white hover:shadow-lg hover:shadow-cyan-950/40 active:translate-y-0"
      >
        <span>{expanded ? lessLabel : moreLabel}</span>
        {!expanded && hiddenCount > 0 && (
          <span className="rounded-md border border-cyan-400/30 bg-cyan-400/[0.12] px-2 py-0.5 font-mono text-xs font-medium text-cyan-200">
            {hiddenCount} more
          </span>
        )}
        <ChevronDownIcon
          className={`h-4 w-4 text-cyan-300 transition-transform duration-300 ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
