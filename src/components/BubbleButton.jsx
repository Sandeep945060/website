export default function BubbleButton({ text = "Click Me", onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative px-10 py-5 text-xl font-bold text-white 
                 bg-gradient-to-r from-pink-500 to-violet-600 rounded-full 
                 overflow-hidden shadow-2xl transition-all duration-300 
                 hover:scale-105 hover:shadow-pink-500/25 active:scale-95"
    >
      <span className="relative z-10">{text}</span>

      {/* Animated Background Ripple */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 
                      transform scale-0 group-hover:scale-100 
                      transition-transform duration-500 ease-out rounded-full"></div>

      {/* Floating Bubbles */}
      <div className="absolute -top-1 -left-1 w-3 h-3 bg-white/30 rounded-full 
                      transform group-hover:animate-ping"></div>
      <div className="absolute -top-2 right-4 w-2 h-2 bg-white/40 rounded-full 
                      transform group-hover:animate-bounce delay-100"></div>
      <div className="absolute bottom-1 -left-1 w-2 h-2 bg-white/35 rounded-full 
                      transform group-hover:animate-pulse delay-200"></div>
      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white/25 rounded-full 
                      transform group-hover:animate-ping delay-75"></div>
      <div className="absolute top-1/2 -right-2 w-2 h-2 bg-white/30 rounded-full 
                      transform -translate-y-1/2 group-hover:animate-bounce delay-150"></div>

      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 
                      to-transparent transform -skew-x-12 -translate-x-full 
                      group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
    </button>
  );
}
