import { Project } from '../components/Project'
import { Section } from '../components/Section'
import type { PortfolioContent } from '../content'

interface PortfolioProps {
  content: PortfolioContent
}

/** Projects, flagship first. Every project after the first is opened by a hairline. */
export function Portfolio({ content }: PortfolioProps) {
  return (
    <Section id="portfolio" heading={content.heading}>
      <div className="flex flex-col gap-12 lg:gap-18">
        {content.projects.map((project, i) => (
          <Project
            key={project.id}
            project={project}
            builtWithLabel={content.builtWithLabel}
            className={i > 0 ? 'border-t border-rule pt-12 lg:pt-18' : ''}
          />
        ))}
      </div>
    </Section>
  )
}
