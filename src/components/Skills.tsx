import { usePortfolio } from '../context/PortfolioContext'
import Icon from './common/Icon'
import SectionHeading from './common/SectionHeading'
import Tags from './common/Tags'
import SpringCard from './motion/SpringCard'
import type { IconName } from '../types/portfolio'

const featuredIconNames: Record<string, IconName> = {
  java: 'java',
  spring: 'spring',
  azure: 'azure',
  architecture: 'layers',
}

export default function Skills() {
  const { data, t } = usePortfolio()
  return (
    <section id="skills" className="content-section scroll-mt-[30px] pt-[62px] max-[760px]:pt-11">
      <SectionHeading eyebrow={t.stack} title={t.stackTitle} marker={data.sections.skills.marker} />
      <div className="featured-skills">
        {data.featuredSkills.map((skill, index) => (
          <SpringCard
            className={`featured-skill featured-skill-${skill.id}`}
            data-aos="portfolio-up"
            data-aos-delay={index * 60}
            key={skill.id}
          >
            <Icon name={featuredIconNames[skill.id] ?? 'layers'} size={32} />
            <h3>{skill.id === 'architecture' ? t.architectureName : skill.name}</h3>
            <p>{t[skill.descriptionKey]}</p>
          </SpringCard>
        ))}
      </div>
      <details className="skills-details">
        <summary>
          {t.showAllSkills}
          <Icon name="arrow-right" size={18} />
        </summary>
        <div className="skills-grid">
          {data.skills.map(skill => (
            <SpringCard className="skill-card" key={skill.id}>
              <Icon name={skill.icon} size={21} />
              <h3>{skill.title}</h3>
              <Tags items={skill.items} />
            </SpringCard>
          ))}
        </div>
      </details>
    </section>
  )
}
