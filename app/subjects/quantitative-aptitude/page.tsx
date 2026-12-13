
import Link from "next/link";

const categories = [
  {
    number: "01",
    name: "Number Fundamentals",
    description: "Build a strong foundation in numbers and basic calculations.",
    topics: [
      "Number System",
      "HCF and LCM",
      "Divisibility Rules",
      "Fractions",
      "Decimals",
    ],
  },
  {
    number: "02",
    name: "Calculation Techniques",
    description: "Improve calculation speed and accuracy.",
    topics: [
      "Simplification",
      "Approximation",
      "BODMAS",
      "Surds and Indices",
    ],
  },
  {
    number: "03",
    name: "Number Series",
    description: "Identify patterns and solve number sequence problems.",
    topics: [
      "Missing Number Series",
      "Wrong Number Series",
      "Pattern-Based Series",
    ],
  },
  {
    number: "04",
    name: "Basic Arithmetic",
    description: "Master important arithmetic concepts used in banking exams.",
    topics: [
      "Percentage",
      "Ratio and Proportion",
      "Average",
      "Problems on Ages",
    ],
  },
  {
    number: "05",
    name: "Commercial Mathematics",
    description: "Learn mathematical concepts related to business and finance.",
    topics: [
      "Profit and Loss",
      "Discount",
      "Simple Interest",
      "Compound Interest",
    ],
  },
  {
    number: "06",
    name: "Time and Work",
    description: "Solve questions involving work, efficiency and time.",
    topics: [
      "Time and Work",
      "Pipes and Cisterns",
      "Work and Wages",
    ],
  },
  {
    number: "07",
    name: "Speed and Distance",
    description: "Understand speed, distance and travel-based problems.",
    topics: [
      "Time, Speed and Distance",
      "Problems on Trains",
      "Boats and Streams",
      "Problems on Races",
    ],
  },
  {
    number: "08",
    name: "Business Mathematics",
    description: "Practice advanced arithmetic applications.",
    topics: [
      "Partnership",
      "Mixture and Alligation",
      "Problems on Investment",
    ],
  },
  {
    number: "09",
    name: "Data Interpretation",
    description: "Analyze numerical information presented through charts and tables.",
    topics: [
      "Tabular DI",
      "Bar Graph",
      "Line Graph",
      "Pie Chart",
      "Caselet DI",
      "Mixed DI",
      "Missing DI",
    ],
  },
  {
    number: "10",
    name: "Equations and Comparison",
    description: "Develop accuracy in equation-based quantitative problems.",
    topics: [
      "Quadratic Equations",
      "Linear Equations",
      "Quantity Comparison",
      "Data Sufficiency",
    ],
  },
  {
    number: "11",
    name: "Advanced Quantitative Aptitude",
    description: "Explore additional mathematical concepts used in selected examinations.",
    topics: [
      "Probability",
      "Permutation and Combination",
      "Problems on Numbers",
      "Data Comparison",
      "Mathematical Inequality",
    ],
  },
];

export default function QuantitativeAptitudePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Subject Hero */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <Link
            href="/subjects"
            className="font-semibold text-blue-700 hover:text-blue-900"
          >
            ← Back to All Subjects
          </Link>

          <p className="mt-10 font-semibold uppercase tracking-widest text-blue-700">
            Main Subject · 01
          </p>

          <h1 className="mt-4 text-4xl font-extrabold text-slate-950 sm:text-5xl">
            Quantitative Aptitude
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Strengthen your mathematical ability, improve calculation
            speed and develop problem-solving skills for banking
            examinations. Learn concepts systematically and prepare
            through structured topic-wise practice.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              Basic Mathematics
            </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              Arithmetic
            </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              Data Interpretation
            </span>
          </div>

        </div>
      </section>

      {/* Subject Information */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-950">
              Learn Concepts
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Understand the fundamentals and methods required to
              solve quantitative aptitude questions.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-950">
              Practice by Topic
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Study individual topics in an organized manner,
              from basic concepts to advanced problems.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-950">
              Improve Performance
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Build speed, accuracy and confidence through
              regular practice.
            </p>
          </div>

        </div>

      </section>

      {/* Topic Categories */}
      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="mb-10">
          <p className="font-semibold uppercase tracking-widest text-blue-700">
            Subject Syllabus
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-950">
            Explore Topics
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-600">
            Explore the major categories and topics covered
            in quantitative aptitude preparation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => (
            <div
              key={category.number}
              className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >

              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                {category.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-950">
                {category.name}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {category.description}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">

                <p className="mb-3 text-sm font-semibold text-slate-800">
                  Topics Covered
                </p>

                <ul className="space-y-2">
                  {category.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-0.5 text-blue-700">•</span>
                      {topic}
                    </li>
                  ))}
                </ul>

              </div>

              <p className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-400">
                Practice questions coming soon
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* Back Navigation */}
      <section className="bg-slate-50 px-6 py-12 text-center">
        <h2 className="text-2xl font-bold text-slate-950">
          Continue Your Preparation
        </h2>

        <p className="mt-3 text-slate-600">
          Explore other subjects to strengthen your banking exam preparation.
        </p>

        <Link
          href="/subjects"
          className="mt-6 inline-block rounded-lg bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
        >
          Explore All Subjects
        </Link>
      </section>

    </main>
  );
}
