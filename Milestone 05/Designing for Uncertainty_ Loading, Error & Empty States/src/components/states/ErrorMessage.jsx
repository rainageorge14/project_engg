function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      <div className="text-5xl mb-4">😵</div>

      <h2 className="text-2xl font-bold mb-2">
        Something went wrong
      </h2>

      <p className="text-gray-600 mb-6">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
