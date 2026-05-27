// app/page.tsx
export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#cfe4d5]">
      {/* Vinyl Record */}
      <div className="relative flex items-center justify-center">
        {/* spinning black circle */}
        <div className="record-spin relative h-[700px] w-[700px] rounded-full bg-black shadow-2xl">
          {/* vinyl grooves */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_180px,#111_181px,#111_183px,transparent_184px)] opacity-30" />

          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-[#111]"
              style={{
                inset: `${70 + i * 14}px`,
                opacity: 0.25,
              }}
            />
          ))}

          {/* center emoji */}
          <div className="absolute left-1/2 top-1/2 flex h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 via-yellow-100 to-orange-300 text-[140px] shadow-inner">
            <span className="emoji-spin">😍</span>
          </div>
        </div>

        {/* Large Text */}
        <h1 className="absolute bottom-[-40px] left-1/2 w-[1400px] -translate-x-1/2 text-center text-[180px] font-light leading-none tracking-tight text-black">
          A New Article
        </h1>
      </div>
    </main>
  );
}