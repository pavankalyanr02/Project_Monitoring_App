const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>

      <p className="text-sm font-medium text-gray-600">
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;