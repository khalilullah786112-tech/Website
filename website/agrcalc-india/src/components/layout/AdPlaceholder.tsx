// Ad placeholder component — renders a labeled container for Google AdSense

interface AdPlaceholderProps {
  slot?: string;
  label?: string;
  className?: string;
  height?: number;
}

export function AdPlaceholder({ label = 'Advertisement', className = '', height = 90 }: AdPlaceholderProps) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center bg-gray-50 border border-dashed border-gray-300 rounded-lg text-center ${className}`}
      style={{ minHeight: `${height}px` }}
      aria-label="Advertisement area"
    >
      <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{label}</span>
    </div>
  );
}
