
import { LogOut, X } from 'lucide-react';

export function ConfirmDialog({
  isOpen,
  title = 'Confarm Logout',
  message = 'Are you sore you want to log out?',
  confirmLabel = 'Confirm Logout',
  cancelLabel = 'Stay Signd in',
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="w-full max-w-md rounded-[12px] border border-slate-200 bg-white p-6 shadow-xl">

        <div className="flex items-start justify-between    gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#15365C]/10 text-[#15365C]">
              <LogOut className="h-5 w-5" aria-hidden="true" />
            </div>

            <h2
              id="confirm-dialog-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-[#2874C8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Dialog Message */}
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {message}
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 whitespace   nowrap runded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#2874C8]"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="shrink-0 whitespace    nowrap rounded-lg bg-[#15365C]     px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F2845] focus-visible:outline-2 focus-visible:outline-[#15365C]"
          >
            {confirmLabel}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ConfirmDialog;
