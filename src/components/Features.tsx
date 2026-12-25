const items = [
  { title: "React + Vite", body: "A modern TypeScript project with Tailwind CSS, ready to run with npm." },
  { title: "One-click push", body: "Send the whole project to your GitHub repo as a single commit." },
  { title: "Safe secrets", body: "Only .env.example (names, no values) is pushed — never your real .env." },
];

export default function Features() {
  return (
    <section id="features" className="border-t border-slate-200 bg-slate-50 py-20">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 sm:grid-cols-3">
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
