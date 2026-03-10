export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent border-dashed rounded-full animate-spin mx-auto mb-4"></div>
        {/* Text */}
        <p className="text-gray-700 font-semibold text-lg">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}
