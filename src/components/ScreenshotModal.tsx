import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { resolvePublicAsset, type ProjectScreenshot } from '../data/projects';

interface ScreenshotModalProps {
  screenshot: ProjectScreenshot | null;
  onClose: () => void;
}

export function ScreenshotModal({ screenshot, onClose }: ScreenshotModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (screenshot) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [screenshot]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native closedby support
    const handleBackdropClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      className="m-auto max-h-[90vh] w-[min(94vw,1100px)] rounded-2xl border border-slate-700/80 bg-[#0B111E] p-4 text-slate-100 shadow-2xl sm:p-6"
    >
      {screenshot && (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <p id={titleId} className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {screenshot.caption}
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close enlarged screenshot"
              className="shrink-0 rounded-lg border border-slate-700 bg-[#121C2C] p-2 text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <img
            src={resolvePublicAsset(screenshot.relativePath)}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            className="max-h-[74vh] w-full rounded-xl border border-slate-800 object-contain bg-[#05080F]"
          />
        </div>
      )}
    </dialog>
  );
}
