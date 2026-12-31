import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import type { Project, SiteContent } from '@/lib/content/types'
import { revealDelay } from '@/lib/motion'

function ProjectStatusBadge({
  status,
  liveLabel,
  soonLabel,
}: {
  status: Project['status']
  liveLabel: string
  soonLabel: string
}) {
  if (status === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-bronze/45 bg-bronze/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sand">
        <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-bronze motion-reduce:animate-none" />
        {liveLabel}
      </span>
    )
  }

  return (
    <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
      {soonLabel}
    </span>
  )
}

export function Projects({ content }: { content: SiteContent }) {
  const { projects } = content

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border/70">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          id="projects-title"
          eyebrow={projects.eyebrow}
          title={projects.title}
          lead={projects.lead}
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {projects.items.map((project, index) => (
            <li key={project.id} data-reveal style={revealDelay(index * 100)} className="flex">
              <article
                data-spotlight
                className="flex flex-1 flex-col rounded-2xl border border-border bg-card p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-bronze/55 hover:shadow-[0_28px_60px_-30px_rgba(201,148,86,0.55)] motion-reduce:hover:translate-y-0 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sand p-2.5">
                    <Image
                      src={project.logo}
                      alt=""
                      aria-hidden
                      width={project.logoWidth}
                      height={project.logoHeight}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <ProjectStatusBadge
                    status={project.status}
                    liveLabel={projects.statusLive}
                    soonLabel={projects.statusSoon}
                  />
                </div>

                <h3 className="mt-6 font-roboto text-2xl font-medium italic tracking-[-0.01em] text-foreground">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                  {project.sector}
                </p>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted">{project.problem}</p>

                {project.status === 'live' && project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link mt-6 inline-flex items-center gap-1.5 self-start font-roboto text-sm font-medium italic text-foreground underline-offset-4 hover:underline"
                  >
                    {project.linkLabel}
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </a>
                ) : (
                  <p className="mt-6 text-sm text-muted/85">{projects.soonNote}</p>
                )}
              </article>
            </li>
          ))}
        </ul>

        <p
          data-reveal
          style={revealDelay(220)}
          className="mt-8 max-w-3xl text-sm leading-relaxed text-muted/85"
        >
          {projects.footnote}
        </p>
      </div>
    </section>
  )
}
