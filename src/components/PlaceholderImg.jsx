// Renders an inline SVG placeholder when a real image is not yet available.
// Replace public/images/*.jpg files with your own licensed photos.
export default function PlaceholderImg({ alt, className = "" }) {
  return (
    <div
      className={`flex items-center justify-center bg-stone-200 text-stone-400 text-sm text-center px-4 ${className}`}
      role="img"
      aria-label={alt}
    >
      <span className="font-medium">{alt}</span>
    </div>
  );
}
