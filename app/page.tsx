import { SectionCard } from '@/components/SectionCard';
import { resumeData } from '@/data/resume';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-6 py-10">
      <header className="rounded-2xl bg-gradient-to-r from-brand to-brand-dark p-8 text-white">
        <p className="text-sm uppercase tracking-[0.2em]">Portfolio</p>
        <h1 className="mt-2 text-4xl font-bold">{resumeData.name}</h1>
        <p className="mt-1 text-xl text-emerald-100">{resumeData.title}</p>
        <p className="mt-4 max-w-3xl text-emerald-50">{resumeData.summary}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <span>{resumeData.location}</span>
          <a className="underline" href={`mailto:${resumeData.email}`}>
            {resumeData.email}
          </a>
        </div>
      </header>

      <SectionCard title="Skills">
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill) => (
            <span key={skill} className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-sm">
              {skill}
            </span>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Experience">
        <div className="space-y-5">
          {resumeData.experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="rounded-xl bg-slate-950/60 p-4">
              <h3 className="text-lg font-semibold">{item.role}</h3>
              <p className="text-sm text-slate-300">
                {item.company} • {item.period}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-200">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Projects">
        <div className="grid gap-4 md:grid-cols-2">
          {resumeData.projects.map((project) => (
            <article key={project.name} className="rounded-xl border border-slate-800 p-4">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <p className="mt-2 text-sm text-slate-300">{project.description}</p>
              <p className="mt-3 text-xs text-brand">{project.stack.join(' • ')}</p>
            </article>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Architecture (Requested Stack)">
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-200">
          <li>
            <strong>Next.js + Tailwind:</strong> Handles UI rendering, responsive design, and SSR/SSG.
          </li>
          <li>
            <strong>Laravel:</strong> Serves as the backend API (see <code>backend/laravel</code> scaffold).
          </li>
          <li>
            <strong>Firebase:</strong> Provides optional auth, Firestore data storage, and analytics support.
          </li>
          <li>
            <strong>Vercel:</strong> Recommended hosting for the Next.js frontend with CI/CD from Git.
          </li>
        </ul>
      </SectionCard>
    </main>
  );
}
