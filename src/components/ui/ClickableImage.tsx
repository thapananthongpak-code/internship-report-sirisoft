export default function ClickableImage({
  src,
  alt,
  className = "",
  onClick,
}: {
  src: string;
  alt: string;
  className?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`ดูรูปขนาดเต็ม: ${alt}`}
      className={`group relative block cursor-zoom-in overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-accent-dark/0 opacity-0 transition-all duration-300 group-hover:bg-accent-dark/30 group-hover:opacity-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-7 w-7 scale-75 text-white drop-shadow transition-transform duration-300 group-hover:scale-100"
        >
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
        </svg>
      </span>
    </button>
  );
}
