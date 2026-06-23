/**
 * Background — fixed full-viewport ambient layers:
 *   - radial color washes (already on body)
 *   - subtle animated grid
 *   - drifting orbs
 *   - vertical scanline
 *   - film noise
 */
export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* Animated grid */}
      <div className="bg-grid-layer animate-grid-pan opacity-60" />

      {/* Drifting glow orbs */}
      <div
        className="absolute -top-32 -right-40 w-[640px] h-[640px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, rgba(94,255,159,0.10) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'floatSlow 14s ease-in-out infinite',
        }}
      />
      <div
        className="absolute -bottom-40 -left-32 w-[560px] h-[560px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle at 70% 70%, rgba(93,239,255,0.08) 0%, transparent 65%)',
          filter: 'blur(80px)',
          animation: 'floatSlow 18s ease-in-out 2s infinite',
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(255,93,255,0.05) 0%, transparent 60%)',
          filter: 'blur(60px)',
          animation: 'floatSlow 12s ease-in-out 1s infinite',
        }}
      />

      {/* Single roaming scanline */}
      <div
        className="absolute left-0 right-0 h-px opacity-50"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(94,255,159,0.5), transparent)',
          animation: 'scanline 9s linear infinite',
          willChange: 'transform',
        }}
      />

      {/* Film noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 50%, rgba(5,6,10,0.6) 100%)',
        }}
      />

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translate(0, 0); }
          50%      { transform: translate(0, -24px); }
        }
      `}</style>
    </div>
  )
}
