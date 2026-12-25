export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 text-center text-sm text-slate-500">
      Built with the 60dB website builder · {new Date().getFullYear()}
    </footer>
  );
}
