'use client';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full space-y-2">
      {label && (
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>{label}</span>
          <span className="font-medium">
            {current} / {total}
          </span>
        </div>
      )}
      <div
        className="relative w-full h-1.5 bg-muted overflow-hidden"
        role="progressbar"
        aria-label={label || 'Progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
      >
        <div style={{ width: percentage + '%' }} className="h-full bg-primary" />
      </div>
    </div>
  );
}
