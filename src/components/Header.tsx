export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <span className="text-lg font-semibold tracking-tight">60dB Dummy</span>
        <nav className="flex gap-6 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900">Features</a>
          <a href="#" className="hover:text-slate-900">Docs</a>
          <a href="#" className="rounded-full bg-slate-900 px-4 py-1.5 text-white hover:bg-slate-700">Get started</a>
        </nav>
      </div>
    </header>
  );
}
