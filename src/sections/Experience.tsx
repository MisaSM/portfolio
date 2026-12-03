import { Section } from '../components/Section'
import type { ExperienceContent } from '../content'

interface ExperienceProps {
  content: ExperienceContent
}

/**
 * Roles newest first, as hairline rows: dates, organization and role, then a
 * short list of points (each with an optional lead). Three columns from xl
 * (at lg the content column is too narrow for three), stacked below that.
 */
export function Experience({ content }: ExperienceProps) {
  return (
    <Section id="experience" heading={content.heading}>
      <ul>
        {content.roles.map((role) => (
          <li
            key={role.organization}
            className="flex flex-col gap-2 border-t border-rule py-6 lg:py-8 xl:grid xl:grid-cols-[9.375rem_minmax(0,1fr)_minmax(0,1.5fr)] xl:items-baseline xl:gap-x-8 xl:gap-y-0"
          >
            <p className="text-meta text-muted tabular-nums">{role.period}</p>
            <div className="flex flex-col gap-2 lg:gap-1.5">
              <h3 className="text-entry font-medium">{role.organization}</h3>
              <p className="font-serif text-meta leading-normal text-muted italic">{role.role}</p>
            </div>
            <ul className="mt-2 flex list-disc flex-col gap-4 pl-4.5 text-body leading-[1.6] xl:mt-0">
              {role.details.map((detail) => (
                <li key={detail.text}>
                  {detail.lead && (
                    <span className="block font-medium tabular-nums">{detail.lead}</span>
                  )}
                  {detail.text}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
