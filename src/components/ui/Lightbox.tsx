import { useEffect } from "react";

export default function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string | null;
  alt?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!src) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
    >
      <button
        onClick={onClose}
        aria-label="ปิดรูปภาพ"
        className="absolute right-4 top-4 text-3xl font-light leading-none text-white transition-transform duration-200 hover:scale-110 hover:text-accent-light"
      >
        &times;
      </button>
      <img
        src={src}
        alt={alt ?? ""}
        onClick={(event) => event.stopPropagation()}
        className="animate-zoom-in max-h-full max-w-full rounded object-contain"
      />
    </div>
  );
}
