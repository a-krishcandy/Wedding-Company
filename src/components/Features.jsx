const items = [
  {
    title: "Full‑service planning",
    desc: "End‑to‑end planning, vendor management, and on‑day coordination.",
  },
  {
    title: "Design & styling",
    desc: "Custom themes, decor, and visual direction to match your story.",
  },
  {
    title: "Destination weddings",
    desc: "Logistics, travel, and guest management for out‑of‑city events.",
  },
];

function Features() {
  return (
    <section className="py-10">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-xl font-semibold">Services we offer</h2>
        <p className="text-xs text-slate-400">
          Tailored packages for every couple.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 hover:border-pink-500/70 hover:-translate-y-1 transition-all"
          >
            <h3 className="text-sm font-semibold mb-2">{item.title}</h3>
            <p className="text-xs text-slate-300">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
