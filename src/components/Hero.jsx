function Hero() {
  return (
    <section className="py-16 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-pink-400 mb-3">
          Wedding Planning Studio
        </p>

        <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-4">
          Crafting unforgettable{" "}
          <span className="text-pink-400">wedding stories</span>.
        </h1>

        <p className="text-sm md:text-base text-slate-300 mb-6 max-w-md">
          From intimate ceremonies to grand celebrations, our team designs and
          manages every detail so you can enjoy your day without stress.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button className="px-5 py-2.5 rounded-full bg-pink-500 hover:bg-pink-400 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950">
            Plan your wedding
          </button>
          <button className="px-5 py-2.5 rounded-full border border-slate-600 hover:border-slate-300 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950">
            View portfolio
          </button>
        </div>

        <div className="mt-8 flex gap-8 text-xs text-slate-300">
          <div>
            <div className="text-lg font-semibold text-white">120+</div>
            <div>Weddings planned</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-white">5+</div>
            <div>Years of experience</div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="aspect-[4/5] rounded-3xl bg-slate-800/80 border border-slate-700 shadow-2xl shadow-pink-500/20" />
        <div className="absolute -left-6 -bottom-6 px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-700 text-xs">
          <div className="font-medium text-white mb-1">Next event</div>
          <div className="text-slate-300">Beachside wedding • 24 Dec</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
