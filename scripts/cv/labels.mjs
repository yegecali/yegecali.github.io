const LABELS = {
  es: {
    summary: 'PERFIL PROFESIONAL',
    experience: 'EXPERIENCIA PROFESIONAL',
    strengths: 'HABILIDADES CLAVE',
    skills: 'COMPETENCIAS TÉCNICAS',
    education: 'FORMACIÓN ACADÉMICA',
    recognition: 'LOGROS Y RECONOCIMIENTOS',
  },
  en: {
    summary: 'PROFESSIONAL PROFILE',
    experience: 'PROFESSIONAL EXPERIENCE',
    strengths: 'KEY STRENGTHS',
    skills: 'TECHNICAL SKILLS',
    education: 'EDUCATION',
    recognition: 'ACHIEVEMENTS AND RECOGNITION',
  },
}

export function getCvLabels(language) {
  return LABELS[language] ?? LABELS.en
}
