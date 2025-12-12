function CallToAction() {
  return (
    <section className="py-12">
      <div className="rounded-3xl border border-pink-500/40 bg-gradient-to-r from-pink-500/15 via-slate-900 to-violet-500/10 px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-lg md:text-xl font-semibold mb-1">
            Ready to start planning?
          </h2>
          <p className="text-xs text-slate-200 max-w-md">
            Share your dates and vision, and our planners will get back to you
            within 24 hours.
          </p>
        </div>
        <button className="px-5 py-2.5 rounded-full bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 transition-colors">
          Book a free call
        </button>
      </div>
    </section>
  );
}

export default CallToAction
