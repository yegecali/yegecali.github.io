import { usePortfolio } from '../context/PortfolioContext'
import { cx } from '../lib/cx'
import ExternalLink from './common/ExternalLink'
import Icon from './common/Icon'
import { useState } from 'react'

export default function ProfileSidebar() {
  const { data, t, socials } = usePortfolio()
  const { profile } = data
  const github = socials.github
  const linkedin = socials.linkedin
  const [imageReady, setImageReady] = useState(false)
  return (
    <div className="hero-visual">
      <div className="hero-tech-orbit" aria-hidden="true">
        <span className="hero-tech hero-tech-java">
          <Icon name="java" />
          <span>Java</span>
        </span>
        <span className="hero-tech hero-tech-spring">
          <Icon name="spring" />
          <span>Spring</span>
        </span>
        <span className="hero-tech hero-tech-reactive">
          <Icon name="webflux" />
          <span>WebFlux</span>
        </span>
        <span className="hero-tech hero-tech-docker">
          <Icon name="docker" />
          <span>Docker</span>
        </span>
        <span className="hero-tech hero-tech-data">
          <Icon name="postgresql" />
          <span>PostgreSQL</span>
        </span>
      </div>
      <aside className="hero-profile" aria-label={profile.name}>
        <div className={cx('hero-portrait', imageReady ? 'is-ready' : 'is-loading')}>
          <img
            ref={image => {
              if (image?.complete) setImageReady(true)
            }}
            onLoad={() => setImageReady(true)}
            onError={() => setImageReady(true)}
            src={`${import.meta.env.BASE_URL}${profile.avatar.path}`}
            alt={t.portraitLabel.replace('{name}', profile.name)}
            width={profile.avatar.width}
            height={profile.avatar.height}
            loading="eager"
            decoding="async"
          />
          <span className="hero-portrait-label" aria-hidden="true">
            {profile.specialty}
          </span>
        </div>
        <div className="hero-profile-details">
          <p className="hero-profile-name">
            {profile.name}
            <span>{profile.monogram.punctuation}</span>
          </p>
          <p className="hero-profile-role">{t.profile}</p>
          <div className="hero-profile-links">
            <a
              className="hero-cv"
              href={`${import.meta.env.BASE_URL}${profile.cv.path}`}
              download={profile.cv.filename}
            >
              <Icon name="download" size={16} />
              {t.downloadCv}
            </a>
            <div className="hero-social-links">
              {github && (
                <ExternalLink href={github.url} className="hero-github" aria-label={github.label}>
                  <Icon name="github" size={19} />
                </ExternalLink>
              )}
              {linkedin && (
                <ExternalLink href={linkedin.url} className="hero-linkedin" aria-label={linkedin.label}>
                  <Icon name="linkedin" size={19} />
                </ExternalLink>
              )}
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
