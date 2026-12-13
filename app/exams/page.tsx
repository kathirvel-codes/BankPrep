
import Link from "next/link";

const exams = [
  {
    number: "01",
    shortName: "IBPS",
    name: "Institute of Banking Personnel Selection",
    description:
      "Prepare for recruitment examinations conducted by IBPS for public sector banks.",
    opportunities: ["IBPS PO", "IBPS Clerk", "IBPS SO", "IBPS RRB"],
  },
  {
    number: "02",
    shortName: "SBI",
    name: "State Bank of India",
    description:
      "Prepare for banking recruitment examinations conducted by the State Bank of India.",
    opportunities: ["SBI PO", "SBI Clerk", "SBI Specialist Cadre"],
  },
  {
    number: "03",
    shortName: "RBI",
    name: "Reserve Bank of India",
    description:
      "Build your preparation for opportunities in India's central banking institution.",
    opportunities: ["RBI Grade B", "RBI Assistant"],
  },
  {
    number: "04",
    shortName: "RRB",
    name: "Regional Rural Banks",
    description:
      "Prepare for officer and office assistant recruitment in regional rural banks.",
    opportunities: ["Officer Scale I", "Officer Scale II", "Officer Scale III", "Office Assistant"],
  },
  {
    number: "05",
    shortName: "NABARD",
    name: "National Bank for Agriculture and Rural Development",
    description:
      "Explore opportunities in rural development, agriculture and development banking.",
    opportunities: ["NABARD Grade A", "NABARD Grade B"],
  },
];

export default function ExamsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Page Heading */}
      <section className="bg-slate-50 px-6 py-20 text-center">
        <p className="font-semibold uppercase tracking-widest text-blue-700">
          Choose your career goal
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">
          Explore Banking Exams
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Find your target examination, understand its opportunities
          and prepare with structured learning and practice.
        </p>
      </section>

      {/* Exam Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {exams.map((exam) => (
            <div
              key={exam.shortName}
              className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                {exam.number}
              </span>

              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-blue-700">
                {exam.shortName}
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-950">
                {exam.name}
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                {exam.description}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-sm font-semibold text-slate-800">
                  Major Examinations
                </p>

                <ul className="mt-3 space-y-2">
                  {exam.opportunities.map((opportunity) => (
                    <li
                      key={opportunity}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <span className="text-blue-600">•</span>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 font-semibold text-blue-700">
                Preparation details coming soon
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Back to Homepage */}
      <section className="pb-16 text-center">
        <Link
          href="/"
          className="font-semibold text-blue-700 transition hover:text-blue-900"
        >
          ← Back to Homepage
        </Link>
      </section>

    </main>
  );
}
