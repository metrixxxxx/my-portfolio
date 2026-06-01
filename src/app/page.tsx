import SmoothLink from "../components/SmoothLink";

export default function Home() {
  const projects = [
    {
      title: "PiyuShop — Headless E‑commerce",
      description:
        "Built a fast, accessible headless e‑commerce storefront that improved conversion and reduced page load times.",
      tech: "Next.js, TypeScript, Tailwind, Stripe",
      role: "Lead Frontend Engineer",
      status: "Case study",
      link: "#",
      action: "Case study",
    },
    {
      title: "Inventory Insights Dashboard",
      description:
        "Designed and implemented an analytics dashboard to help product teams visualize inventory and sales trends.",
      tech: "React, D3, Node.js",
      role: "Frontend Engineer",
      status: "Completed",
      link: "#",
      action: "View details",
    },
    {
      title: "Marketing Landing Kit",
      description:
        "A reusable component kit and templates for marketing pages, improving landing page build time by 60%.",
      tech: "Next.js, Storybook, Tailwind",
      role: "UI Engineer",
      status: "Live",
      link: "#",
      action: "Preview",
    },
  ];

  const achievements = [
    {
      title: "Impact",
      description:
        "Products and features shipped that improved core metrics for clients and employers.",
      ach1: "Increased checkout conversion by 18% across a major retail client",
      ach2: "Reduced bundle JS payloads by 40% through code-splitting and optimization",
    },
    {
      title: "Certifications",
      description: "Continued learning and formal credentials.",
      ach1: "Certified in Modern JavaScript and Frontend Performance",
      ach2: "Completion of UX Design fundamentals",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950" style={{ backgroundColor: '#eef2f4', color: '#111827' }}>
      <header className="sticky top-0 z-10 border-b bg-slate-50/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold tracking-wide">Earl Matrix</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
            <SmoothLink href="#projects" className="hover:text-black">Work</SmoothLink>
            <SmoothLink href="#about" className="hover:text-black">Services</SmoothLink>
            <SmoothLink href="#contact" className="hover:text-black">Contact</SmoothLink>
            <div className="ml-4 h-8 w-8 rounded-md bg-zinc-200"></div>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-10">
        <section className="relative overflow-hidden rounded-3xl bg-slate-50 p-8 shadow-sm border border-slate-200 animate-fade-in-up">
          <div className="container-max relative z-10">
            <p className="inline-block rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">AVAILABLE FOR FREELANCE</p>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2 relative">
                <h1 className="hero-name-bg">Earl Matrix</h1>
                <h2 className="mt-2 text-5xl font-extrabold"><span className="muted block opacity-30">Earl Matrix</span><span className="block text-pink-500">Alvarez</span></h2>
                <p className="mt-4 max-w-2xl text-lg muted">I design and build clean websites and logos for small businesses — from digital menus to event pages.</p>

                <div className="mt-6 flex gap-3">
                  <button className="btn btn-ghost">Hire me</button>
                  <SmoothLink href="#projects" className="btn btn-primary">View work</SmoothLink>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Web Design','Web Dev','Logo Design','HTML / CSS','Mobile-friendly','Digital Menus','Event Pages'].map(tag => (
                    <span key={tag} className="tag-pill text-sm px-3 py-1 rounded-full border">{tag}</span>
                  ))}
                </div>
              </div>

              <aside className="flex flex-col gap-4">
                <div className="card text-center py-4">
                  <div className="text-sm muted">Services</div>
                  <div className="mt-2 text-2xl font-semibold">3+</div>
                </div>
                <div className="card text-center py-4">
                  <div className="text-sm muted">Location</div>
                  <div className="mt-2 text-2xl font-semibold">PH</div>
                </div>
              </aside>
            </div>
          </div>

          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute left-8 top-10 hero-bg-large">Earl Matrix</div>
          </div>
        </section>

        <section id="about" className="space-y-6 rounded-3xl bg-slate-50/90 p-10 shadow-lg shadow-slate-200/40 border border-slate-200 animate-fade-in-up delay-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-xl font-semibold">01</span>
            <h2 className="text-2xl font-semibold">About Me</h2>
          </div>
          <p className="max-w-4xl text-base leading-8 text-zinc-700">
            I help product teams ship delightful web experiences by focusing on performance, accessibility, and measurable outcomes. My approach combines user-centered design with pragmatic engineering: I prototype quickly, iterate with user feedback, and instrument results.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <h3 className="text-lg font-semibold">Favorite tools</h3>
              <p className="mt-3 text-sm text-zinc-600">Next.js, TypeScript, Tailwind CSS, React, Vercel</p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <h3 className="text-lg font-semibold">Currently learning</h3>
              <p className="mt-3 text-sm text-zinc-600">Design systems, performance engineering, and backend-for-frontend patterns.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-6 rounded-3xl bg-slate-50/90 p-10 shadow-lg shadow-slate-200/40 border border-slate-200 animate-fade-in-up delay-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-xl font-semibold">02</span>
            <h2 className="text-2xl font-semibold">Projects</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="project-card rounded-3xl border border-zinc-200 bg-zinc-50 p-6 opacity-0 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in-up"
              >
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                  <li>• Tech used: {project.tech}</li>
                  <li>• Role: {project.role}</li>
                  <li>• Status: {project.status}</li>
                </ul>
                <a
                  href={project.link}
                  className="mt-6 inline-block rounded-full bg-pink-500 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-pink-600"
                >
                  {project.action}
                </a>
              </article>
            ))}
          </div>
          
          {/* What I do section */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">What I do</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="card">
                <h4 className="font-semibold">Web Development</h4>
                <p className="mt-2 text-sm muted">Fast, responsive websites built from scratch — menus, events, and business pages.</p>
              </div>
              <div className="card">
                <h4 className="font-semibold">Web Design</h4>
                <p className="mt-2 text-sm muted">Clean layouts designed around your brand that look great on any screen.</p>
              </div>
              <div className="card">
                <h4 className="font-semibold">Logo Design</h4>
                <p className="mt-2 text-sm muted">Simple, memorable logos that work across all platforms and sizes.</p>
              </div>
            </div>
          </div>

          {/* Sample work */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Sample Work</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {["Digital Menu Page","Event Landing Page","Brand Logo Set","Small Biz Website"].map((item, idx) => (
                <div key={item} className={`sample-tile p-4 rounded-lg`}> 
                  <div className="h-28 rounded-md bg-white/30"></div>
                  <div className="mt-3 text-sm font-semibold">{item}</div>
                  <div className="text-xs muted">Web Design · Development</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA box */}
          <div className="mt-8 card border-slate-200">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-sm muted">Let’s work together</div>
                <div className="mt-2 font-semibold">Got a project in mind? I’d love to hear about it.</div>
                <div className="mt-2 text-sm muted">alvarezmatrix@gmail.com</div>
              </div>
              <div>
                <SmoothLink href="#contact" className="btn btn-primary">Get in touch</SmoothLink>
              </div>
            </div>
          </div>
        </section>
        
        <section id="achievements" className="space-y-6 rounded-3xl bg-slate-50/90 p-10 shadow-lg shadow-slate-200/40 border border-slate-200 animate-fade-in-up delay-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-xl font-semibold">03</span>
            <h2 className="text-2xl font-semibold">Achievements</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {achievements.map((achievement) => (
              <article
                key={achievement.title}
                className="achievement-card rounded-3xl border border-zinc-200 bg-zinc-50 p-6 opacity-0 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in-up"
              >
                <h3 className="text-xl font-semibold">{achievement.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {achievement.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600">
                  <li>• {achievement.ach1}</li>
                  <li>• {achievement.ach2}</li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="space-y-6 rounded-3xl bg-slate-50/90 p-10 shadow-lg shadow-slate-200/40 border border-slate-200 animate-fade-in-up delay-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-xl font-semibold">04</span>
            <h2 className="text-2xl font-semibold">Skills</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Frontend</p>
              <p className="mt-3 font-medium">HTML, CSS, JavaScript, TypeScript</p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Frameworks</p>
              <p className="mt-3 font-medium">React, Next.js, Tailwind</p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Tools</p>
              <p className="mt-3 font-medium">Git, Vercel, Figma, Storybook</p>
            </div>
          </div>
        </section>

        <section id="contact" className="space-y-6 rounded-3xl bg-slate-50/90 p-10 shadow-lg shadow-slate-200/40 border border-slate-200 animate-fade-in-up delay-1">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-100 text-xl font-semibold">05</span>
            <h2 className="text-2xl font-semibold">Contact</h2>
          </div>
          <p className="max-w-3xl text-base leading-8 text-zinc-700">
            Interested in working together? I&apos;m open to freelance and contract work. Tell me about your project and timeline.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:hello@earlmatrix.dev" className="rounded-full bg-pink-500 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-pink-600">Get in touch</a>
            <a href="https://linkedin.com/in/earlmatrix" className="text-sm font-medium text-zinc-700 hover:underline text-zinc-200">LinkedIn</a>
            <a href="https://github.com/earlmatrix" className="text-sm font-medium text-zinc-700 hover:underline text-zinc-200">GitHub</a>
          </div>
        </section>
        <footer className="site-footer">
          <div className="container-max">
            <div className="flex items-center justify-between">
              <div>© 2026 Earl Matrix Alvarez</div>
              <div className="text-sm muted">Fiverr · Contact</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
