function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-10">
      <div className="max-w-6xl mx-auto px-4 py-6 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Wedding Co. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-200 transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-slate-200 transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-slate-200 transition-colors">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
