import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ReceiptPreviewModalProps {
  url: string;
  mimeType: string;
  fileName: string;
  onClose: () => void;
}

export function ReceiptPreviewModal({
  url,
  mimeType,
  fileName,
  onClose,
}: ReceiptPreviewModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const isPdf = mimeType === 'application/pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Receipt preview: ${fileName}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#081833]/80 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-slate-300 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#F4F7FA] px-5 py-3.5">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium text-[#0E6E78]">
              Payment Receipt Preview
            </p>
            <p className="truncate text-sm font-semibold text-[#081833]">
              {fileName}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={url}
              download={fileName}
              className="rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0F2B66] hover:border-[#0F2B66]"
            >
              Download
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close receipt preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-300 bg-white text-[#142033] hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-4">
          {isPdf ? (
            <iframe
              src={url}
              title={fileName}
              className="h-[70vh] w-full rounded-sm border border-slate-200 bg-white"
            />
          ) : (
            <img
              src={url}
              alt={fileName}
              className="max-h-[72vh] w-auto max-w-full rounded-sm border border-slate-200 bg-white object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
