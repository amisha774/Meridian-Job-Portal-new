import { Link } from "react-router-dom";
const AboutPage = () => {
  return <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">About Meridian</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
            Built to replace opaque job boards with structured, transparent hiring
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Meridian connects software engineers, product designers, data specialists, and operations leaders directly with verified hiring teams. Every listing requires explicit salary ranges, realistic timelines, and clear role expectations.
          </p>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            For recruiting teams, Meridian unifies company branding, candidate resume review, shortlisting, and real-time interview scheduling into a single workspace—removing fragmented spreadsheets and unreturned email threads.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
    to="/jobs"
    className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
  >
              Browse Open Roles
            </Link>
            <Link
    to="/contact"
    className="rounded-lg border border-slate-200 dark:border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
  >
              Contact Our Team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <img
    src="/src/assets/images/about_team_collaboration_1795108889050.jpg"
    alt="Meridian hiring specialists reviewing candidate portfolios together"
    referrerPolicy="no-referrer"
    className="w-full h-auto object-cover"
  />
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 border-t border-slate-200 dark:border-slate-800 pt-12 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            01. Verified Organizations
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Every employer profile is tied to an active recruiter account and moderated to eliminate ghost listings and duplicate postings.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            02. Real-Time Pipeline Clarity
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Candidates see instant status updates when applications move from review to shortlisted or interview scheduled—never left guessing.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            03. Resume & Skill Intelligence
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Automated PDF structure analysis identifies recognized technical competencies and surfaces roles aligned with your background.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            04. Smart Job Recommendations
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Discover relevant career opportunities with intelligent job recommendations based on your skills, experience, qualifications, and professional interests.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            05. Secure User Authentication
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Secure login and registration help protect user accounts and provide separate workspaces for job seekers, recruiters, and administrators.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            06. Seamless Application Management
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Apply for jobs, track application progress, manage candidate profiles, and simplify the hiring journey through one organized platform.
          </p>
        </div>
      </div>


    {/* Project Credits Section */}
    <section className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-12">
      <div className="text-center mb-10">
        <p className="text-sm font-semibold text-blue-700 dark:text-blue-400">
          Project Credits
        </p>

        <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
          Meet the People Behind Meridian
        </h2>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Designed and developed as part of the MERN Stack Development course.
        </p>
      </div>

      
      <div className="max-w-2xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">

        <div className="grid grid-cols-2 gap-4 sm:gap-8">

          {/* Project Developer */}
          <div className="flex flex-col items-center text-center">
            <img
              src="src/assets/images/developer.jpg"
              alt="Project Developer"
              className="h-20 w-20 rounded-full object-cover"
            />

            <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Amisha Rathod
            </h3>

            <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
              Project Developer
            </p>

            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Responsible for frontend, backend, database integration and application development.
            </p>
          </div>

          {/* Project Mentor */}
          <div className="flex flex-col items-center text-center">
            <img
              src="/src/assets/images/mentor.jpg"
              alt="Project Mentor"
              className="h-20 w-20 rounded-full object-cover"
            />

            <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Mr. Arpit Gaveshinde 
            </h3>

            <p className="mt-1 text-xs font-semibold text-blue-700 dark:text-blue-400">
              Project Guide & Mentor
            </p>

            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Provided technical guidance, mentorship and supervision throughout the project.
            </p>
          </div>

        </div>
      </div>


      {/* Institute Details */}
      <div className="mt-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Universal Informatics
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Bhawarkua, Indore, Madhya Pradesh
        </p>

        <p className="mt-4 font-semibold text-blue-700 dark:text-blue-400">
          MERN Stack Development Course
        </p>

        <p className="mt-5 border-t border-slate-200 dark:border-slate-800 pt-5 text-xs text-slate-500 dark:text-slate-400">
          © 2026 Meridian. Developed as an academic and practical learning project.
        </p>
      </div>
    </section>



    </div>;
};
export {
  AboutPage
};
