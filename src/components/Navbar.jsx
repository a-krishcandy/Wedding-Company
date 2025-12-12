function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500" />
          <span className="font-semibold tracking-tight">Wedding Co.</span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <a
            href="#"
            className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-full px-1"
          >
            Home
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-full px-1"
          >
            Services
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-full px-1"
          >
            Gallery
          </a>
          <a
            href="#"
            className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-full px-1"
          >
            Contact
          </a>
        </nav>

        <button className="text-sm font-medium px-4 py-2 rounded-full bg-pink-500 hover:bg-pink-400 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 focus:ring-offset-slate-950">
          Book Consultation
        </button>
      </div>
    </header>
  );
}

export default Navbar;
