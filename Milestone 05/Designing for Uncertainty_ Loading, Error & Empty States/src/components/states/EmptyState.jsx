function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      <div className="text-6xl mb-4">📭</div>

      <h2 className="text-2xl font-bold mb-2">
        {title}
      </h2>

      <p className="text-gray-600 mb-6 max-w-md">
        {message}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
