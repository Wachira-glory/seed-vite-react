export function Loader({ fullScreen = false }: { fullScreen?: boolean }) {
  const containerClasses = fullScreen 
    ? "fixed inset-0 flex items-center justify-center bg-slate-50 bg-opacity-75 z-50"
    : "flex items-center justify-center p-8 w-full h-full";

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-3"></div>
        <p className="text-slate-500 font-medium text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  )
}
