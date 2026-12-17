import { readFile, mkdir, writeFile, rename, rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument } from 'pdfkit'
import { getCvLabels } from './cv/labels.mjs'
import { createWriter } from './cv/pdf-writer.mjs'
import { renderCvDocument, renderFooter } from './cv/document.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const data = JSON.parse(await readFile(path.join(root, 'src/data/portfolio.json'), 'utf8'))
const language = data.defaultLanguage
const t = data.translations[language]
if (!t) throw new Error(`Unknown CV language: ${language}`)

const publicRoot = path.join(root, 'public')
const cv = data.profile.cv
const content = cv.content[language]
const output = path.resolve(publicRoot, cv.path)
if (path.isAbsolute(cv.path) || !output.startsWith(`${publicRoot}${path.sep}`) || !cv.path.endsWith('.pdf')) {
  throw new Error('profile.cv.path must be a relative PDF path inside public/')
}

// The reference is public/cv/example.pdf: Letter, serif type, centered identity,
// black section rules and employer/role on the left with location/dates on the right.
const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 42, bottom: 42, left: 43, right: 43 },
  bufferPages: true,
  lang: language,
  info: {
    Title: `${cv.fullName ?? data.profile.name} | ${t.profile}`,
    Author: cv.fullName ?? data.profile.name,
    Subject: t.profile,
    Creator: 'Portfolio CV generator',
  },
})
const chunks = []
const completed = new Promise((resolve, reject) => {
  doc.on('data', chunk => chunks.push(chunk))
  doc.on('end', () => resolve(Buffer.concat(chunks)))
  doc.on('error', reject)
})

const left = 43
const width = doc.page.width - left * 2
const writer = createWriter(doc, { left, width })
const labels = getCvLabels(language)

renderCvDocument(doc, writer, { data, language, t, cv, content, labels })
const pageCount = renderFooter(doc, writer, data)

doc.end()
const pdf = await completed
await mkdir(path.dirname(output), { recursive: true })
const temporary = `${output}.${process.pid}.tmp`
try {
  await writeFile(temporary, pdf)
  await rename(temporary, output)
} finally {
  await rm(temporary, { force: true })
}
console.log(`CV generado: ${cv.path} (${pageCount} páginas)`)
