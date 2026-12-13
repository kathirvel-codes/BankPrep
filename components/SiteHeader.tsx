
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* BankPrep Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-blue-800">
          Bank<span className="text-slate-900">Prep</span>
          <span className="text-blue-600">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="transition hover:text-blue-700">
            Home
          </Link>

          <Link href="/subjects" className="transition hover:text-blue-700">
  Subjects
</Link>

          <Link href="/exams" className="transition hover:text-blue-700">
  Exams
</Link>

          <Link href="/#features" className="transition hover:text-blue-700">
            Features
          </Link>

          <Link href="/#about" className="transition hover:text-blue-700">
            About
          </Link>
        </div>

        {/* Get Started Button */}
        <Link
          href="/subjects"
          className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Get Started
        </Link>

      </nav>
    </header>
  );
}
