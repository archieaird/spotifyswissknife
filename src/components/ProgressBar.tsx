interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  showPercentage?: boolean;
}

export default function ProgressBar({ progress, label, showPercentage = true }: ProgressBarProps) {
  return (
    <div className="w-full">
      {label && <div className="text-sm mb-2">{label}</div>}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-spotify-green h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      {showPercentage && (
        <div className="text-xs text-text-secondary mt-1">{Math.round(progress)}%</div>
      )}
    </div>
  );
}