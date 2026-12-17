import { usePortfolio } from '../context/PortfolioContext'
import { cx } from '../lib/cx'
import SectionHeading from './common/SectionHeading'
import Tags from './common/Tags'
import Icon from './common/Icon'
import type { Job, Language, Translation } from '../types/portfolio'
import { Card } from './ui/card'

interface ExperienceCardProps {
  job: Job
  language: Language
  t: Translation
}

// Keep the collapsed card concise; remaining highlights stay in the details panel.
const VISIBLE_HIGHLIGHTS = 1

function splitHighlights(highlights: string[]) {
  return { visible: highlights.slice(0, VISIBLE_HIGHLIGHTS), rest: highlights.slice(VISIBLE_HIGHLIGHTS) }
}

function ExperienceCard({ job, language, t, index }: ExperienceCardProps & { index: number }) {
  const copy = job.content[language]
  const { visible, rest } = splitHighlights(copy.highlights)
  return (
    <li className="experience-step" data-aos="portfolio-up" data-aos-delay={index * 60}>
      <div className="experience-timeline-date">
        <time className="experience-year-start" dateTime={job.startYear}>
          {job.startYear}
        </time>
        {job.endYear ? (
          <time className="experience-year-end" dateTime={job.endYear}>
            {job.endYear}
          </time>
        ) : (
          <span className="experience-current">{t.present}</span>
        )}
      </div>
      <Card
        className={cx('experience-card', !job.endYear && 'is-current')}
        aria-labelledby={`job-${job.id}`}
      >
        <div className="experience-body">
          <header className="experience-header">
            <span
              className={cx(
                'company-monogram',
                job.logo && 'has-logo',
                job.logo && `company-monogram--${job.id}`,
              )}
              aria-hidden="true"
            >
              {job.logo ? <img src={`${import.meta.env.BASE_URL}${job.logo}`} alt="" /> : job.initials}
            </span>
            <div className="experience-identity">
              <p className="experience-company">{job.company}</p>
              <h3 id={`job-${job.id}`}>{job.role}</h3>
              <p className="experience-meta">
                <Icon name="map-pin" size={13} />
                {job.location}
              </p>
              <p className="experience-mobile-period">
                <time dateTime={job.startYear}>{job.startYear}</time>
                <span aria-hidden="true">—</span>
                {job.endYear ? (
                  <time dateTime={job.endYear}>{job.endYear}</time>
                ) : (
                  <span className="experience-current">{t.present}</span>
                )}
              </p>
            </div>
          </header>
          <p className="experience-summary">{copy.summary}</p>
          <h4 className="experience-contributions">{t.experienceContributions}</h4>
          <ul className="experience-highlights">
            {visible.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Tags items={job.tags} />
          <details className="experience-details">
            <summary>
              {t.experienceDetails}
              <span aria-hidden="true">+</span>
            </summary>
            <ul className="experience-highlights">
              {[...rest, ...copy.details].map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h4>{t.experienceRecognition}</h4>
            <ul className="experience-highlights">
              {copy.recognition.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>
      </Card>
    </li>
  )
}

export default function Experience() {
  const { data, t, language } = usePortfolio()
  return (
    <section id="experience" className="content-section experience scroll-mt-[30px] pt-[62px] max-[760px]:pt-11">
      <SectionHeading
        eyebrow={t.experienceLabel}
        title={t.experienceTitle}
        marker={data.sections.experience.marker}
      />
      <p className="section-description">{t.experienceDescription}</p>
      <ol className="experience-timeline">
        {data.experience.map((job, index) => (
          <ExperienceCard key={job.id} job={job} language={language} t={t} index={index} />
        ))}
      </ol>
      <article className="education-card" data-aos="portfolio-up">
        <Icon name="code" size={24} />
        <div>
          <span className="experience-label">{t.educationLabel}</span>
          <h3>{t.educationDegree}</h3>
          <p>{data.education.institution}</p>
          <p className="experience-meta">
            {data.education.startYear} — {data.education.endYear} · {data.education.location}
          </p>
        </div>
      </article>
    </section>
  )
}
