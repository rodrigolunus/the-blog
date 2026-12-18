type SpinLoaderProps = {
  className?: string;
};

export function SpinLoader({ className = '' }: SpinLoaderProps) {
  return (
    <div
      className={`flex items-center justify-center ${className}`.trim()}
    >
      <div className='w-15 h-15 border-5 border-t-transparent border-slate-900 rounded-full animate-spin'></div>
    </div>
  );
}
