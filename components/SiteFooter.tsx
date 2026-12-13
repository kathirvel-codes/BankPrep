
export default function SiteFooter() {
  return (
    <footer className="bg-slate-950 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 md:flex-row">

        {/* BankPrep Brand */}
        <div>
          <h2 className="text-2xl font-extrabold">
            Bank<span className="text-blue-400">Prep</span>
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Learn. Practice. Improve. Achieve.
          </p>
        </div>

        {/* Copyright */}
        <p className="text-sm text-slate-400">
          © 2026 BankPrep. Built for banking aspirants.
        </p>

      </div>
    </footer>
  );
}
