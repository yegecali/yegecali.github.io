// pdfkit renders Unicode dashes as missing glyphs in Times; normalize them to ASCII.
export const clean = value => String(value).replace(/[‐-―−]/g, '-')
