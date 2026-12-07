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
        className="group inline-flex min-h-[2.75rem] items-center justify-center gap-2.5 border-none bg-transparent px-3 py-2 text-[0.9375rem] font-semibold text-slate-200 transition-colors duration-200 hover:text-cyan-400"
      >
        <span>{expanded ? lessLabel : moreLabel}</span>
        {!expanded && hiddenCount > 0 && (
          <span className="rounded-md border border-cyan-400/30 bg-cyan-400/[0.12] px-2 py-0.5 font-mono text-xs font-medium text-cyan-200">
            {hiddenCount} more
          </span>
        )}
        <span
          className={`inline-flex transition-transform duration-200 ${
            expanded ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"
          }`}
        >
          <ChevronDownIcon
            className={`h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:text-cyan-400 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>
    </div>
  );
}
