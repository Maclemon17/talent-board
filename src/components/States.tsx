interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  title = "No applications yet",
  description = "When candidates apply, they'll appear here.",
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      {/* Illustration */}
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-neutral-50 text-4xl">
        📋
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-base font-semibold text-neutral-800">{title}</p>
        <p className="max-w-xs text-sm text-neutral-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Something went wrong while loading applications.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-rose-100 bg-rose-50 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-3xl">
        ⚠️
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-semibold text-rose-800">Failed to load</p>
        <p className="max-w-xs text-xs text-rose-600">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose-700 active:scale-95"
        >
          Try again
        </button>
      )}
    </div>
  );
}
