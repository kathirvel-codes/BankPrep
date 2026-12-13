

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Navigation Bar */}
      

      {/* Hero Section */}
      <section id="home" className="relative overflow-hidden bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">

          <div>
            <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              Your Free Banking Exam Preparation Platform
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Prepare Smart.
              <span className="block text-blue-700">Achieve More.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Prepare for India's major banking exams with topic-wise
              practice, mock tests, detailed explanations and performance
              tracking. Everything you need, in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#exams"
                className="rounded-lg bg-blue-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
              >
                Explore Exams →
              </a>

              <a
                href="#features"
                className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
              >
                Explore Features
              </a>
            </div>

            <p className="mt-7 text-sm font-medium text-slate-500">
              Free access • Practice anytime • Learn at your pace
            </p>
          </div>

          {/* Hero Information Card */}
          <div className="relative">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/60 sm:p-10">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Your preparation starts here
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    Banking Exam Hub
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-blue-700">
                  BP
                </div>
              </div>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-700">
                    01
                  </div>
                  <div>
                    <h3 className="font-semibold">Topic-wise Practice</h3>
                    <p className="text-sm text-slate-500">
                      Strengthen your concepts
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-100 font-bold text-indigo-700">
                    02
                  </div>
                  <div>
                    <h3 className="font-semibold">Full-Length Mock Tests</h3>
                    <p className="text-sm text-slate-500">
                      Experience real exam practice
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-100 font-bold text-sky-700">
                    03
                  </div>
                  <div>
                    <h3 className="font-semibold">Performance Analysis</h3>
                    <p className="text-sm text-slate-500">
                      Understand your progress
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-7 rounded-xl bg-blue-700 p-5 text-white">
                <p className="text-sm text-blue-100">
                  Our mission
                </p>
                <p className="mt-1 text-lg font-semibold">
                  Quality preparation should be accessible to everyone.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Explore Subjects Section */}
      <section id="subjects" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-700">
              Build your fundamentals
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Explore Subjects
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Strengthen your concepts with subject-wise and
              topic-wise practice. Learn at your own pace.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-700">
                01
              </div>
              <h3 className="mt-6 text-xl font-bold">
                Quantitative Aptitude
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Improve your calculation speed and problem-solving
                skills through mathematics practice.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-700">
                02
              </div>
              <h3 className="mt-6 text-xl font-bold">
                Reasoning Ability
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Develop logical thinking with puzzles, seating
                arrangements and other reasoning topics.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-700">
                03
              </div>
              <h3 className="mt-6 text-xl font-bold">
                English Language
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Practise grammar, vocabulary, reading comprehension
                and verbal ability.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-700">
                04
              </div>
              <h3 className="mt-6 text-xl font-bold">
                General Awareness
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Improve your knowledge of current events and
                important general awareness topics.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl font-bold text-blue-700">
                05
              </div>
              <h3 className="mt-6 text-xl font-bold">
                Banking Awareness
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Learn banking concepts, financial terminology,
                RBI functions and economic fundamentals.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-800 p-7 text-white">
              <h3 className="text-2xl font-bold">
                Learn. Practise. Improve.
              </h3>
              <p className="mt-3 leading-7 text-blue-100">
                Choose a subject, explore its topics and improve
                your preparation one step at a time.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Exams Section */}
      <section id="exams" className="mx-auto max-w-7xl px-6 py-24">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-700">
            Choose your goal
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">
            Explore Banking Exams
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Find your target examination and build your preparation
            with structured learning and regular practice.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
            <span className="text-sm font-bold text-blue-700">01 / IBPS</span>
            <h3 className="mt-4 text-xl font-bold">IBPS Exams</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Prepare for PO, Clerk and Specialist Officer examinations.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              Explore preparation →
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
            <span className="text-sm font-bold text-blue-700">02 / SBI</span>
            <h3 className="mt-4 text-xl font-bold">SBI Exams</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Practice for SBI PO, Junior Associate and other SBI exams.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              Explore preparation →
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
            <span className="text-sm font-bold text-blue-700">03 / RBI</span>
            <h3 className="mt-4 text-xl font-bold">RBI Exams</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Prepare for RBI Grade B and other relevant RBI examinations.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              Explore preparation →
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
            <span className="text-sm font-bold text-blue-700">04 / RRB</span>
            <h3 className="mt-4 text-xl font-bold">Regional Rural Banks</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Practice for Officer Scale and Office Assistant examinations.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              Explore preparation →
            </a>
          </div>

          <div className="rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
            <span className="text-sm font-bold text-blue-700">05 / NABARD</span>
            <h3 className="mt-4 text-xl font-bold">NABARD Exams</h3>
            <p className="mt-3 leading-7 text-slate-600">
              Build your preparation for NABARD Grade A and other exams.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              Explore preparation →
            </a>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-blue-800 p-7 text-white">
            <h3 className="text-2xl font-bold">Your goal. Your preparation.</h3>
            <p className="mt-3 leading-7 text-blue-100">
              More exams and structured learning resources will be
              added as BankPrep grows.
            </p>
            <a href="#features" className="mt-6 inline-block font-semibold text-white hover:text-blue-200">
              Discover BankPrep →
            </a>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-700">
              Learn and improve
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">
              Everything You Need to Prepare
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                01
              </div>
              <h3 className="mt-6 text-xl font-bold">Question Practice</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Practice questions topic by topic with easy, moderate
                and hard difficulty levels.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                02
              </div>
              <h3 className="mt-6 text-xl font-bold">Mock Examinations</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Attempt structured mock tests with a timer and
                examination-style interface.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
                03
              </div>
              <h3 className="mt-6 text-xl font-bold">Detailed Analysis</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Review your answers, understand explanations and
                track your preparation progress.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-5xl px-6 py-24 text-center">

        <p className="font-semibold uppercase tracking-widest text-blue-700">
          About BankPrep
        </p>

        <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">
          Making Banking Exam Preparation Accessible
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          BankPrep is being developed as a free learning platform
          for banking aspirants across India. Our aim is to bring
          practice questions, mock examinations, explanations and
          performance insights together in one place.
        </p>

      </section>

      
      

    </main>
  );
}
