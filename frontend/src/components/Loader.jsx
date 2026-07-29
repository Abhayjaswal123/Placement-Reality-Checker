const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#07111F] px-4">
      
      <div className="relative flex items-center justify-center">
        
        {/* GLOW */}
        <div className="absolute h-32 w-32 rounded-full bg-cyan-400/10 blur-3xl" />

        {/* OUTER RING */}
        <div className="h-24 w-24 rounded-full border border-white/10 bg-[#0D1B2A]" />

        {/* SPINNER */}
        <div className="absolute h-24 w-24 animate-spin rounded-full border-[3px] border-transparent border-t-cyan-400 border-r-cyan-300" />

        {/* INNER LOGO */}
        <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-[#07111F] text-base font-black tracking-wider text-cyan-300">
          PRC
        </div>
      </div>

      <p className="mt-8 text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
        {message}
      </p>

      <div className="mt-4 flex gap-2">
        <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-300 [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-200" />
      </div>
    </div>
  );
};

export default Loader;