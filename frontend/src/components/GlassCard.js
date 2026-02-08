export const GlassCard = ({ children, className = '', hover = false }) => {
  return (
    <div
      className={`bg-slate-900/50 backdrop-blur-md border border-white/5 rounded-2xl shadow-xl overflow-hidden ${
        hover ? 'hover:border-indigo-500/30 hover:shadow-indigo-500/10 transition-all duration-300' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
