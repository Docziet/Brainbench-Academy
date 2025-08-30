import React, { useMemo, useState } from "react";

/**
 * Brainbench Academy – High-Fidelity Wireframe
 * Single-file React prototype with simple in-memory router.
 *
 * Notes for implementers:
 * - Uses TailwindCSS utility classes for a clean, modern, high-fidelity wireframe.
 * - Replace placeholder images (gradients/blocks) with production assets later.
 * - Copy is tuned for a Nigerian audience (clear, simple English) while staying persuasive.
 * - Subtle cross-links to Brainbench Hub and Brainbench Technology appear in the footer and CTA ribbons.
 */

const pages = [
  { key: "home", label: "Home" },
  { key: "courses", label: "Courses" },
  { key: "admissions", label: "Admissions" },
  { key: "ideas", label: "IDEAS Project" },
  { key: "about", label: "About" },
  { key: "faqs", label: "FAQs" },
  { key: "contact", label: "Contact" },
];

const coursesData = [
  {
    id: "web-dev",
    title: "Website Development (Frontend + Backend)",
    tag: "Beginner–Intermediate",
    duration: "12 weeks",
    mode: "Hybrid (Onsite + Online support)",
    price: "Scholarship & paid options",
    outcomes: [
      "Build responsive websites with HTML, CSS, and JavaScript",
      "Work with frameworks (React) and backend basics (Node, APIs)",
      "Deploy projects and build a portfolio for jobs and gigs",
    ],
    modules: [
      "Web Basics & Tools",
      "UI Basics & Responsive Layouts",
      "JavaScript Essentials",
      "React Fundamentals",
      "APIs & Simple Backend",
      "Project & Portfolio Week",
    ],
  },
  {
    id: "mobile-dev",
    title: "Mobile Development (Android + Cross‑platform)",
    tag: "Beginner–Intermediate",
    duration: "12 weeks",
    mode: "Hybrid (Onsite + Online support)",
    price: "Scholarship & paid options",
    outcomes: [
      "Build simple Android apps",
      "Understand UI patterns and state management",
      "Publish a demo app and showcase your skills",
    ],
    modules: [
      "Mobile UI & UX basics",
      "Kotlin/Flutter intro",
      "State & Navigation",
      "Data & APIs",
      "Testing & Release",
      "Capstone App",
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    tag: "Beginner–Intermediate",
    duration: "12 weeks",
    mode: "Hybrid (Onsite + Online support)",
    price: "Scholarship & paid options",
    outcomes: [
      "Tell stories with data for business decisions",
      "Use Python, spreadsheets, and visualization tools",
      "Build a job-ready portfolio with mini-projects",
    ],
    modules: [
      "Data Literacy & Ethics",
      "Spreadsheets & SQL",
      "Python for Data",
      "Visualization (Matplotlib/BI)",
      "Mini-Projects",
      "Capstone: Local problem case study",
    ],
  },
];

function Container({ children }) {
  return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700">
      {children}
    </span>
  );
}

function Stat({ value, label }) {
  return (
    <div className="rounded-2xl border p-6 shadow-sm">
      <div className="text-3xl font-semibold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-zinc-600">{label}</div>
    </div>
  );
}

function Nav({ current, onNavigate }) {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500" />
            <span className="text-lg font-semibold">Brainbench Academy</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            {pages.map((p) => (
              <button
                key={p.key}
                onClick={() => onNavigate(p.key)}
                className={
                  "text-sm transition-colors " +
                  (current === p.key
                    ? "text-indigo-600"
                    : "text-zinc-700 hover:text-indigo-600")
                }
              >
                {p.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("admissions")}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700"
            >
              Apply
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="mt-20 border-t bg-zinc-50">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500" />
              <span className="text-lg font-semibold">Brainbench</span>
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              Building skills, projects, and careers for youths in Nigeria.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold">Academy</div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li><button onClick={() => onNavigate("courses")}>Courses</button></li>
              <li><button onClick={() => onNavigate("admissions")}>Admissions</button></li>
              <li><button onClick={() => onNavigate("ideas")}>IDEAS Project</button></li>
              <li><button onClick={() => onNavigate("faqs")}>FAQs</button></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">More</div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li><button onClick={() => onNavigate("about")}>About Us</button></li>
              <li><button onClick={() => onNavigate("contact")}>Contact</button></li>
              <li>
                {/* Subtle cross-links */}
                <a className="hover:underline" href="#" onClick={(e)=>e.preventDefault()}>
                  Brainbench Hub (workspace for creatives)
                </a>
              </li>
              <li>
                <a className="hover:underline" href="#" onClick={(e)=>e.preventDefault()}>
                  Brainbench Technology (fieldwork & services)
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Get updates</div>
            <p className="mt-3 text-sm text-zinc-600">Join our WhatsApp community for news, scholarships, and internship tips.</p>
            <button className="mt-4 w-full rounded-xl border px-4 py-2 text-sm font-medium hover:bg-white">
              Join WhatsApp Community
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between border-t py-6 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} Brainbench. All rights reserved.</span>
          <span>Made in Ekiti, Nigeria</span>
        </div>
      </Container>
    </footer>
  );
}

function CTAHubTechRibbon() {
  return (
    <div className="mt-12 rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="text-sm font-semibold">Need a place to work or deploy your skills?</div>
          <p className="mt-1 text-sm text-zinc-600">
            Explore <span className="font-medium">Brainbench Hub</span> for power, internet, and shared resources. 
            For installation, networking, and CBT services, talk to <span className="font-medium">Brainbench Technology</span>.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-xl border px-4 py-2 text-sm font-medium hover:bg-white">Visit Hub</button>
          <button className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-black">See Technology Services</button>
        </div>
      </div>
    </div>
  );
}

function HomePage({ onNavigate }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <Container>
          <div className="grid items-center gap-10 py-16 md:grid-cols-2">
            <div>
              <Badge>Youth-focused • Job-ready</Badge>
              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Learn tech skills. Build real projects. Get ready for work.
              </h1>
              <p className="mt-4 text-zinc-600">
                Brainbench Academy trains over 700 young people in Web & Mobile Development and Data Science.
                Clear lessons, hands-on practice, and support from mentors.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => onNavigate("admissions")} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow hover:bg-indigo-700">Apply Now</button>
                <button onClick={() => onNavigate("courses")} className="rounded-xl border px-5 py-3 text-sm font-medium hover:bg-white">Browse Courses</button>
              </div>
              <div className="mt-6 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-zinc-200 to-zinc-300" />
                  ))}
                </div>
                <p className="text-sm text-zinc-600">Trusted by students across Ekiti and the southwest.</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] w-full rounded-3xl border bg-gradient-to-br from-indigo-50 to-violet-50" />
              <div className="absolute -bottom-6 -left-6 hidden w-40 rounded-2xl border bg-white p-4 shadow-sm md:block">
                <div className="h-2 w-24 rounded bg-zinc-200" />
                <div className="mt-2 h-2 w-32 rounded bg-zinc-200" />
                <div className="mt-4 h-24 rounded-xl bg-zinc-100" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="mt-8">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat value="700+" label="Learners supported" />
            <Stat value="3 Tracks" label="Web, Mobile, Data" />
            <Stat value="12 Weeks" label="Per cohort" />
            <Stat value="Mentors" label="From local industry" />
          </div>
        </Container>
      </section>

      <section className="mt-16">
        <Container>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Popular Courses</h2>
            <button onClick={() => onNavigate("courses")} className="text-sm text-indigo-600 hover:underline">See all</button>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {coursesData.map((c) => (
              <div key={c.id} className="group rounded-2xl border p-5 shadow-sm transition hover:shadow-md">
                <div className="aspect-video w-full rounded-xl bg-zinc-100" />
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <div className="text-sm text-zinc-500">{c.tag}</div>
                    <div className="mt-1 text-lg font-semibold">{c.title}</div>
                    <div className="mt-1 text-sm text-zinc-600">{c.duration} • {c.mode}</div>
                  </div>
                </div>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="mt-4 w-full rounded-xl border px-4 py-2 text-sm font-medium hover:bg-white">Course Details</button>
              </div>
            ))}
          </div>

          <CTAHubTechRibbon />
        </Container>
      </section>

      <section className="mt-16">
        <Container>
          <div className="grid items-center gap-8 rounded-3xl border p-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">World Bank–supported IDEAS Project</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Free digital skills training for less privileged youths in the southwest, focused on Web/Mobile and Data Science.
                Learn, complete a project, get certified, and prepare for internships.
              </p>
              <div className="mt-4 flex gap-3">
                <button onClick={() => onNavigate("ideas")} className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white">Learn More</button>
                <button onClick={() => onNavigate("admissions")} className="rounded-xl border px-4 py-2 text-sm font-medium">Apply</button>
              </div>
            </div>
            <div className="aspect-[4/3] w-full rounded-2xl bg-zinc-100" />
          </div>
        </Container>
      </section>
    </>
  );
}

function CoursesPage({ onSelectCourse }) {
  return (
    <Container>
      <div className="py-12">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Courses</h1>
            <p className="mt-2 max-w-2xl text-zinc-600">Choose a path and start building. Simple lessons, real practice, and mentor support.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-xl border px-3 py-2 text-sm font-medium">All</button>
            <button className="rounded-xl border px-3 py-2 text-sm font-medium">Web</button>
            <button className="rounded-xl border px-3 py-2 text-sm font-medium">Mobile</button>
            <button className="rounded-xl border px-3 py-2 text-sm font-medium">Data</button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {coursesData.map((c) => (
            <div key={c.id} className="group rounded-2xl border p-5 shadow-sm transition hover:shadow-md">
              <div className="aspect-video w-full rounded-xl bg-zinc-100" />
              <div className="mt-4 text-sm text-zinc-500">{c.tag}</div>
              <div className="mt-1 text-lg font-semibold">{c.title}</div>
              <div className="mt-1 text-sm text-zinc-600">{c.duration} • {c.mode}</div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                {c.outcomes.slice(0,2).map((o, i) => <li key={i}>{o}</li>)}
              </ul>
              <button onClick={() => onSelectCourse(c.id)} className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}

function CourseDetail({ courseId, onBack, onApply }) {
  const course = useMemo(() => coursesData.find(c => c.id === courseId), [courseId]);
  if (!course) return null;
  return (
    <Container>
      <div className="py-10">
        <button onClick={onBack} className="text-sm text-indigo-600 hover:underline">← Back to courses</button>
        <div className="mt-4 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-semibold">{course.title}</h1>
            <div className="mt-2 flex flex-wrap gap-2 text-sm text-zinc-600">
              <Badge>{course.tag}</Badge>
              <Badge>{course.duration}</Badge>
              <Badge>{course.mode}</Badge>
            </div>
            <div className="mt-6 aspect-video w-full rounded-2xl bg-zinc-100" />
            <div className="mt-6">
              <h3 className="text-xl font-semibold">What you will learn</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {course.outcomes.map((o, i) => <li key={i}>{o}</li>)}
              </ul>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-semibold">Modules</h3>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-zinc-700">
                {course.modules.map((m, i) => <li key={i}>{m}</li>)}
              </ol>
            </div>
          </div>
          <aside className="md:col-span-1">
            <div className="rounded-2xl border p-5 shadow-sm">
              <div className="text-sm text-zinc-500">Tuition</div>
              <div className="mt-1 text-2xl font-semibold">{course.price}</div>
              <p className="mt-2 text-sm text-zinc-600">Part-scholarships may be available for eligible learners.</p>
              <button onClick={onApply} className="mt-4 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Apply for this course</button>
              <div className="mt-4 rounded-xl bg-zinc-50 p-4 text-xs text-zinc-600">
                <div className="font-medium">Career support</div>
                Portfolio reviews, internship tips, and guidance on freelance gigs.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Container>
  );
}

function AdmissionsPage() {
  return (
    <Container>
      <div className="py-12">
        <h1 className="text-3xl font-semibold">Admissions</h1>
        <p className="mt-2 max-w-2xl text-zinc-600">Follow these simple steps to join the next cohort. If you need help, send us a message and we will respond fast.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {["Fill Form", "Short Pre-test", "Matriculation", "Attend Classes", "Build Project", "Certification"].map((step, i) => (
            <div key={i} className="rounded-2xl border p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">{i+1}</div>
                <div className="text-lg font-semibold">{step}</div>
              </div>
              <p className="mt-2 text-sm text-zinc-600">Short description of {step.toLowerCase()} and what to expect.</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border p-6">
          <h3 className="text-xl font-semibold">Apply now</h3>
          <p className="mt-1 text-sm text-zinc-600">Tell us about yourself. We will contact you with the next steps.</p>
          <form className="mt-4 grid gap-4 md:grid-cols-3">
            <input placeholder="Full name" className="rounded-xl border px-4 py-2 text-sm" />
            <input placeholder="Email" className="rounded-xl border px-4 py-2 text-sm" />
            <input placeholder="Phone" className="rounded-xl border px-4 py-2 text-sm" />
            <select className="rounded-xl border px-4 py-2 text-sm">
              <option>Choose course</option>
              {coursesData.map((c) => <option key={c.id}>{c.title}</option>)}
            </select>
            <select className="rounded-xl border px-4 py-2 text-sm">
              <option>Preferred mode</option>
              <option>Onsite</option>
              <option>Hybrid</option>
            </select>
            <button className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Submit</button>
          </form>
        </div>
      </div>
    </Container>
  );
}

function IDEASPage() {
  return (
    <Container>
      <div className="py-12">
        <h1 className="text-3xl font-semibold">IDEAS Project</h1>
        <p className="mt-2 max-w-2xl text-zinc-600">
          The IDEAS Project supports free digital skills training for 700+ youths in the southwest of Nigeria, with focus on Web/Mobile Development and Data Science.
          Activities include mentorship, incubation, and pathways to internships.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {title: "Focus Areas", points: ["Education & Tech", "Job readiness", "Real projects"]},
            {title: "Goals", points: ["Skills & jobs", "Social impact", "Economic growth"]},
            {title: "Journey", points: ["Register", "Learn & build", "Certify & apply"]},
          ].map((card, i) => (
            <div key={i} className="rounded-2xl border p-5 shadow-sm">
              <div className="text-lg font-semibold">{card.title}</div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                {card.points.map((p, idx) => <li key={idx}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border p-6">
          <h3 className="text-xl font-semibold">Join the waitlist</h3>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input placeholder="Full name" className="flex-1 rounded-xl border px-4 py-2 text-sm" />
            <input placeholder="Email" className="flex-1 rounded-xl border px-4 py-2 text-sm" />
            <button className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white">Join</button>
          </div>
        </div>
      </div>
    </Container>
  );
}

function AboutPage() {
  return (
    <Container>
      <div className="py-12">
        <h1 className="text-3xl font-semibold">About Brainbench Academy</h1>
        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-zinc-700">
              We teach practical tech skills—web, mobile, and data—to help people get jobs, internships, and freelance gigs. Our method is simple: clear teaching, hands-on practice, and community support.
            </p>
            <p className="mt-4 text-zinc-700">
              Brainbench Academy is part of the Brainbench family alongside Brainbench Hub (workspace) and Brainbench Technology (field services). Together, we support learning, building, and deploying real solutions.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border p-5">
                <div className="text-3xl font-semibold">3+</div>
                <div className="text-sm text-zinc-600">Years of impact</div>
              </div>
              <div className="rounded-2xl border p-5">
                <div className="text-3xl font-semibold">700+</div>
                <div className="text-sm text-zinc-600">Learners supported</div>
              </div>
            </div>
          </div>
          <div className="aspect-[4/3] w-full rounded-2xl bg-zinc-100" />
        </div>
      </div>
    </Container>
  );
}

function FAQsPage() {
  const faqs = [
    {
      q: "Do I need a laptop?",
      a: "A laptop is best. You can start with shared resources at Brainbench Hub while you plan for yours.",
    },
    {
      q: "Are classes online or onsite?",
      a: "We run hybrid: onsite sessions with online support and resources.",
    },
    {
      q: "Will I get a certificate?",
      a: "Yes, after you complete classes, project, and assessments.",
    },
    {
      q: "Any scholarships?",
      a: "Limited slots exist. Apply early and state your need.",
    },
  ];
  return (
    <Container>
      <div className="py-12">
        <h1 className="text-3xl font-semibold">Frequently Asked Questions</h1>
        <div className="mt-6 divide-y rounded-2xl border">
          {faqs.map((f, i) => (
            <details key={i} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <span className="text-sm font-medium">{f.q}</span>
                <span className="text-xs text-zinc-500">(toggle)</span>
              </summary>
              <p className="mt-2 text-sm text-zinc-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Container>
  );
}

function ContactPage() {
  return (
    <Container>
      <div className="py-12">
        <h1 className="text-3xl font-semibold">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-zinc-600">Questions about admissions, partnerships, or media? We respond quickly.</p>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <form className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input placeholder="Full name" className="rounded-xl border px-4 py-2 text-sm" />
                <input placeholder="Email" className="rounded-xl border px-4 py-2 text-sm" />
              </div>
              <input placeholder="Phone" className="rounded-xl border px-4 py-2 text-sm" />
              <select className="rounded-xl border px-4 py-2 text-sm">
                <option>General</option>
                <option>Admissions</option>
                <option>Partnerships</option>
                <option>Media</option>
              </select>
              <textarea placeholder="Your message" rows={5} className="rounded-xl border px-4 py-2 text-sm" />
              <button className="w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 sm:w-auto">Send message</button>
            </form>
          </div>
          <aside>
            <div className="rounded-2xl border p-5 shadow-sm">
              <div className="text-sm text-zinc-500">Address</div>
              <div className="mt-1 text-sm">Ekiti State, Nigeria</div>
              <div className="mt-4 text-sm text-zinc-500">WhatsApp</div>
              <div className="mt-1 text-sm">Community group link</div>
              <div className="mt-4 text-sm text-zinc-500">Email</div>
              <div className="mt-1 text-sm">hello@brainbench.example</div>
            </div>
          </aside>
        </div>
        <CTAHubTechRibbon />
      </div>
    </Container>
  );
}

export default function BrainbenchAcademyWireframe() {
  const [route, setRoute] = useState("home");
  const [courseId, setCourseId] = useState(null);

  const onNavigate = (key) => {
    setCourseId(null);
    setRoute(key);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Nav current={route} onNavigate={onNavigate} />

      {route === "home" && <HomePage onNavigate={onNavigate} />}

      {route === "courses" && !courseId && (
        <CoursesPage onSelectCourse={(id) => setCourseId(id)} />
      )}
      {route === "courses" && courseId && (
        <CourseDetail courseId={courseId} onBack={() => setCourseId(null)} onApply={() => onNavigate("admissions")} />
      )}

      {route === "admissions" && <AdmissionsPage />}
      {route === "ideas" && <IDEASPage />}
      {route === "about" && <AboutPage />}
      {route === "faqs" && <FAQsPage />}
      {route === "contact" && <ContactPage />}

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
