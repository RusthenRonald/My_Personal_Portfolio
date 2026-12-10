export type EducationStatus = 'ongoing' | 'completed'

export type Education = {
  degree:      { pt: string; en: string }
  institution: string
  location:    string
  period:      { pt: string; en: string }
  status:      EducationStatus
  /** Optional: only where there is something to add beyond the heading. */
  description?: { pt: string; en: string }
  /** Diploma or certificate image, shown as a "view" link when present. */
  image?:      string
}

export const educationData: Education[] = [
  {
    degree: {
      pt: 'Pós-graduação em Inteligência Artificial',
      en: 'Postgraduate Degree in Artificial Intelligence',
    },
    institution: 'Gran Faculdade',
    location:    'EAD',
    period:      { pt: 'Dezembro 2026 — Cursando', en: 'December 2026 — In progress' },
    status:      'ongoing',
    description: {
      pt: 'Atualmente, estou me especializando em Inteligência Artificial pela Gran Faculdade, aprofundando meus conhecimentos sobre modelos de aprendizado de máquina, redes neurais e aplicações de IA. Busco entender melhor essas tecnologias e como aplicá-las no desenvolvimento de soluções inteligentes.',
      en: 'I am currently specializing in Artificial Intelligence at Gran Faculdade, deepening my knowledge of machine learning models, neural networks, and AI applications. My goal is to better understand these technologies and how to apply them to building intelligent solutions.',
    },
  },
  {
    degree: {
      pt: 'Pós-graduação em Ciência de Dados',
      en: 'Postgraduate Degree in Data Science',
    },
    institution: 'Gran Faculdade',
    location:    'EAD',
    period:      { pt: 'Dezembro 2026 — Cursando', en: 'December 2026 — In progress' },
    status:      'ongoing',
    description: {
      pt: 'Atualmente, estou me especializando em Ciência de Dados pela Gran Faculdade, estudando conceitos relacionados à análise, organização e interpretação de dados. Meu objetivo é desenvolver uma visão mais ampla sobre como os dados podem ser utilizados para gerar informações relevantes e apoiar a tomada de decisões.',
      en: 'I am currently specializing in Data Science at Gran Faculdade, studying concepts related to the analysis, organization, and interpretation of data. My goal is to build a broader view of how data can be used to generate meaningful insights and support decision-making.',
    },
  },
  {
    degree: {
      pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      en: 'Associate Degree in Systems Analysis and Development',
    },
    institution: 'Universidade Tiradentes (UNIT)',
    location:    'Aracaju, Sergipe',
    period:      { pt: 'Concluído em Julho 2026', en: 'Completed in July 2026' },
    status:      'completed',
    description: {
      pt: 'Formação superior voltada ao desenvolvimento, análise e manutenção de sistemas computacionais, abrangendo programação, desenvolvimento de software, banco de dados e soluções tecnológicas. Colação de grau em 30 de julho de 2026.',
      en: 'Higher education degree focused on the development, analysis, and maintenance of computer systems, covering programming, software development, databases, and technology solutions. Graduated on July 30, 2026.',
    },
    image: '/diploma_borrado.png',
  },
]
