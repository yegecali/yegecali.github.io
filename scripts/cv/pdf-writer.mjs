import { clean } from './text-utils.mjs'

// Encapsulates pdfkit's mutable `doc.y` cursor behind a small layout API so the
// document builder never touches the text-flow state directly.
export function createWriter(doc, { left, width, bottomMargin = 42 }) {
  function style(size = 10.5, bold = false, italic = false) {
    doc
      .font(italic ? 'Times-Italic' : bold ? 'Times-Bold' : 'Times-Roman')
      .fontSize(size)
      .fillColor('#111111')
  }

  function height(value, { size = 10.5, bold = false, italic = false, indent = 0 } = {}) {
    style(size, bold, italic)
    return doc.heightOfString(clean(value), { width: width - indent, lineGap: 1.5 })
  }

  function ensureSpace(points) {
    if (doc.y + points > doc.page.height - bottomMargin) {
      doc.addPage()
      return true
    }
    return false
  }

  function text(
    value,
    { size = 10.5, bold = false, italic = false, indent = 0, gap = 4, link, align = 'left' } = {},
  ) {
    ensureSpace(height(value, { size, bold, italic, indent }) + gap)
    style(size, bold, italic)
    doc.text(clean(value), left + indent, doc.y, { width: width - indent, lineGap: 1.5, link, align })
    doc.y += gap
  }

  function section(title, nextHeight = 60) {
    ensureSpace(33 + nextHeight)
    doc.y += 8
    text(title, { size: 11, bold: true, gap: 3 })
    doc
      .moveTo(left, doc.y)
      .lineTo(left + width, doc.y)
      .lineWidth(0.8)
      .strokeColor('#111111')
      .stroke()
    doc.y += 7
  }

  function row(primary, secondary, { size = 10.5, italic = false, gap = 3 } = {}) {
    style(size, true, italic)
    const rightWidth = Math.min(width * 0.37, doc.widthOfString(clean(secondary)) + 2)
    const primaryWidth = width - rightWidth - 15
    const primaryHeight = doc.heightOfString(clean(primary), { width: primaryWidth, lineGap: 1.5 })
    const secondaryHeight = doc.heightOfString(clean(secondary), { width: rightWidth, lineGap: 1.5 })
    const rowHeight = Math.max(primaryHeight, secondaryHeight)
    ensureSpace(rowHeight + gap)
    const y = doc.y
    doc.text(clean(primary), left, y, { width: primaryWidth, lineGap: 1.5 })
    doc.text(clean(secondary), left + width - rightWidth, y, {
      width: rightWidth,
      align: 'right',
      lineGap: 1.5,
    })
    doc.y = y + rowHeight + gap
  }

  function bullets(items, { italic = false, continuation } = {}) {
    for (const item of items) {
      // A bullet stays with its complete paragraph; no clipped height boxes.
      if (ensureSpace(height(item, { indent: 20, italic }) + 3) && continuation) continuation()
      const y = doc.y
      style(10.5)
      doc.text('•', left + 7, y, { width: 8, lineBreak: false })
      doc.y = y
      text(item, { indent: 20, italic, gap: 3 })
    }
  }

  return { left, width, style, height, ensureSpace, text, section, row, bullets }
}
