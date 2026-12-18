
export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[10px] border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F6F9] text-[#15365C]">
        {icon}
      </div>





    <h3 className="font-display text-base font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-1.5 max-w-md text-sm text-slate-600">
        {description}
      </p>

      {actionLabel && onAction && (
            <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex shrink-0 items-center whitespace-nowrap rounded-lg bg-[#2874C8] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1F61AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2874C8]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
