import { clean } from './text-utils.mjs'

export function renderCvDocument(doc, writer, { data, language, t, cv, content, labels }) {
  const { text, section, row, height, bullets } = writer

  text((cv.fullName ?? data.profile.name).toLocaleUpperCase(language), {
    size: 15,
    bold: true,
    align: 'center',
    gap: 5,
  })
  text(content.headline ?? t.educationDegree, { size: 14, bold: true, align: 'center', gap: 5 })
  text([cv.location ?? t.location, data.profile.email, cv.phone].filter(Boolean).join(' • '), {
    size: 10,
    align: 'center',
    gap: 3,
  })

  renderLinks(doc, writer, data)

  section(labels.summary, height(content.summary))
  text(content.summary)
  section(labels.strengths, 70)
  bullets(content.strengths)
  section(labels.experience, 100)
  renderExperience(doc, writer, { data, language, content, t })

  section(labels.recognition, 70)
  renderRecognition(doc, writer, { data, language, content })

  renderCompetencies(doc, writer, { content, labels })

  section(labels.education, 30)
  row(data.education.institution.toLocaleUpperCase(language), data.education.location, { size: 10 })
  row(t.educationDegree, `${data.education.startYear} - ${data.education.endYear}`, {
    italic: true,
    gap: 4,
  })
}

export function renderFooter(doc, writer, data) {
  const { left, style } = writer
  const pages = doc.bufferedPageRange()
  for (let index = 0; index < pages.count; index++) {
    doc.switchToPage(index)
    style(8)
    doc
      .fillColor('#555555')
      .text(`${data.profile.name} | ${index + 1} / ${pages.count}`, left, doc.page.height - 24, {
        lineBreak: false,
      })
  }
  return pages.count
}

// Keep live professional links on one unobtrusive line under the contact details.
function renderLinks(doc, writer, data) {
  const { left, width, style } = writer
  const links = [
    ...data.socials.map(social => ({ label: social.label, url: social.url })),
    { label: 'Portfolio', url: data.metadata.siteUrl },
  ]
  style(9)
  const linkGap = 16
  const linksWidth =
    links.reduce((total, link) => total + doc.widthOfString(link.label), 0) + linkGap * (links.length - 1)
  let linkX = left + (width - linksWidth) / 2
  const linkY = doc.y
  for (const link of links) {
    const linkWidth = doc.widthOfString(link.label)
    doc.text(link.label, linkX, linkY, {
      width: linkWidth + 1,
      lineBreak: false,
      link: link.url,
      underline: true,
    })
    linkX += linkWidth + linkGap
  }
  doc.y = linkY + 16
}

function renderExperience(doc, writer, { data, language, content, t }) {
  const { height, row, text, bullets, ensureSpace } = writer
  for (const job of data.experience) {
    const copy = content.experience?.[job.id] ?? job.content[language]
    const responsibilities = copy.responsibilities ?? [...copy.highlights, ...copy.details]
    ensureSpace(54 + height(copy.summary) + height(responsibilities[0] ?? '', { indent: 20 }))
    row(job.company.toLocaleUpperCase(language), job.location)
    row(job.role, `${job.startYear} - ${job.endYear ?? t.present}`, { gap: 6 })
    text(copy.summary, { gap: 6 })
    bullets(responsibilities, {
      continuation: () => {
        row(job.company.toLocaleUpperCase(language), language === 'es' ? 'Continuación' : 'Continued')
        text(job.role, { bold: true, gap: 6 })
      },
    })
    doc.y += 6
  }
}

function renderRecognition(doc, writer, { data, language, content }) {
  const { height, text, bullets, ensureSpace } = writer
  for (const job of data.experience) {
    const recognition = (content.experience?.[job.id] ?? job.content[language]).recognition
    if (!recognition.length) continue
    ensureSpace(24 + height(recognition[0], { indent: 20 }))
    text(job.company, { bold: true, gap: 4 })
    bullets(recognition)
    doc.y += 2
  }
}

function renderCompetencies(doc, writer, { content, labels }) {
  const { left, width, height, ensureSpace, section, style } = writer
  const competenciesHeight = content.competencies.reduce(
    (total, competency) => total + height(`${competency.title}: ${competency.items}`, { bold: true }) + 3,
    96,
  )
  if (competenciesHeight <= doc.page.height - 84) ensureSpace(competenciesHeight)
  section(labels.skills, 70)
  for (const competency of content.competencies) {
    const combined = `${competency.title}: ${competency.items}`
    ensureSpace(height(combined, { bold: true }) + 4)
    style(10.5, true)
    doc.text(`${clean(competency.title)}: `, left, doc.y, { width, lineGap: 1.5, continued: true })
    style()
    doc.text(clean(competency.items), { continued: false })
    doc.y += 3
  }
}
