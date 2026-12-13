
import Link from "next/link";

const subjects = [
  {
    number: "01",
    name: "Quantitative Aptitude",
    description:
      "Improve calculation speed and problem-solving skills through mathematics.",
    topics:
      "Simplification, Number Series, Percentage, Profit and Loss, Time and Work",
    href: "/subjects/quantitative-aptitude",
  },
  {
    number: "02",
    name: "Reasoning Ability",
    description:
      "Develop logical thinking and analytical skills through different reasoning problems.",
    topics:
      "Puzzles, Seating Arrangement, Syllogism, Coding-Decoding, Inequality",
    href: null,
  },
  {
    number: "03",
    name: "English Language",
    description:
      "Improve grammar, vocabulary, reading comprehension and verbal ability.",
    topics:
      "Reading Comprehension, Error Detection, Cloze Test, Vocabulary, Para Jumbles",
    href: null,
  },
  {
    number: "04",
    name: "General Awareness",
    description:
      "Stay informed about important events, developments and general knowledge.",
    topics:
      "Current Affairs, Static GK, Economy, National and International News",
    href: null,
  },
  {
    number: "05",
    name: "Banking Awareness",
    description:
      "Understand banking concepts, financial systems and important economic terminology.",
    topics:
      "RBI, Banking History, Financial Awareness, Monetary Policy, Banking Terms",
    href: null,
  },
];

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Page Heading */}
      <section className="bg-slate-50 px-6 py-20 text-center">
        <p className="font-semibold uppercase tracking-widest text-blue-700">
          Learn step by step
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">
          Explore All Subjects
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Choose a subject, explore its topics and strengthen your
          banking examination preparation with structured practice.
        </p>
      </section>

      {/* Subject Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {subjects.map((subject) => (
            <div
              key={subject.number}
              className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                {subject.number}
              </span>

              <h2 className="mt-6 text-xl font-bold text-slate-950">
                {subject.name}
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                {subject.description}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-sm font-semibold text-slate-800">
                  Important Topics
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {subject.topics}
                </p>
              </div>

              <div className="mt-6">
                {subject.href ? (
                  <Link
                    href={subject.href}
                    className="font-semibold text-blue-700 transition hover:text-blue-900"
                  >
                    Explore Subject →
                  </Link>
                ) : (
                  <span className="font-semibold text-slate-400">
                    Topic practice coming soon
                  </span>
                )}
              </div>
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

