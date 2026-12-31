import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  accent?: string
  lead?: string
  id?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
  id,
  align = 'left',
}: SectionHeadingProps) {
  const titleNode: ReactNode = (
    <>
      {title}
      {accent ? (
        <span className="block italic font-semibold tracking-[-0.015em]">{accent}</span>
      ) : null}
    </>
  )

  return (
    <div
      data-reveal
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="field-label">{eyebrow}</p>
      <h2
        id={id}
        className="mt-4 font-roboto text-3xl font-medium italic leading-[1.05] tracking-[-0.025em] text-foreground text-balance sm:text-4xl lg:text-[2.75rem]"
      >
        {titleNode}
      </h2>
      {lead ? (
        <p className="mt-5 text-base leading-relaxed text-muted text-pretty sm:text-[17px]">{lead}</p>
      ) : null}
    </div>
  )
}
