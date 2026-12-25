export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-indigo-600">Website Builder</p>
      <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl">
        A dummy site, ready to push to GitHub
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
        This is a sample project generated for testing the GitHub integration. Edit it, publish it,
        or push the whole repo straight to GitHub.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <a href="#" className="rounded-full bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500">Push to GitHub</a>
        <a href="#features" className="rounded-full border border-slate-300 px-6 py-3 font-medium hover:border-slate-400">Learn more</a>
      </div>
    </section>
  );
}
