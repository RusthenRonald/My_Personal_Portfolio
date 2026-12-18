import { type IconType } from 'react-icons'
import { BrainCircuit } from 'lucide-react'
import {
  SiFastapi,
  SiFigma,
  SiNextdotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiSpringboot,
  SiStorybook,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'

export type Tech = {
  name: string
  icon: IconType
}

export type Experience = {
  period:   { pt: string; en: string }
  role:     { pt: string; en: string }
  company:  string
  location: string
  description: { pt: string; en: string }
  stack:    Tech[]
  /** Year the role started. */
  startYear: number
  /** Year the role ended, or null when it is ongoing. */
  endYear:   number | null
}

export const experienceData: Experience[] = [
  {
    period:   { pt: 'Jan 2025 — Jun 2025', en: 'Jan 2025 — Jun 2025' },
    role:     { pt: 'Trainee', en: 'Trainee' },
    company:  'SergipeTec',
    location: 'Aracaju, Sergipe',
    description: {
      pt: 'Como trainee no SergipeTec, integrei o time responsável por um sistema de detecção de fraudes para o Banese. Atuei na construção de funcionalidades ponta a ponta, na análise dos dados que sustentavam a detecção e na otimização de código já existente. Foi onde acompanhei pela primeira vez um produto inteiro, do processamento dos dados até a interface que o usuário final enxerga.',
      en: 'As a trainee at SergipeTec, I joined the team behind a fraud detection system for Banese. I built features end to end, analysed the data the detection relied on, and improved existing code. It was where I first followed a whole product through, from the data processing to the interface the end user sees.',
    },
    stack: [
      { name: 'Python', icon: SiPython },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'React', icon: SiReact },
      { name: 'Machine Learning', icon: BrainCircuit },
      { name: 'Figma', icon: SiFigma },
    ],
    startYear: 2025,
    endYear:   2025,
  },
  {
    period:   { pt: 'Agosto 2025 — Atualmente', en: 'Agosto 2025  — Present' },
    role:     { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    company:  'Ajulabs',
    location: 'Aracaju, Sergipe',
    description: {
      pt: 'Atualmente sou Desenvolvedor Full Stack na Ajulabs, atuando remotamente em projetos para empresas nacionais e internacionais.Trabalho com desenvolvimento web e mobile, colaborando diariamente com equipes globais em um ambiente ágil, contribuindo para soluções escaláveis e de alta qualidade enquanto aprimoro continuamente minhas habilidades técnicas e de comunicação em inglês.',
      en: 'I am currently a Full Stack Developer at Ajulabs, working remotely on projects for both national and international companies. I develop web and mobile applications while collaborating daily with global teams in an agile environment. My role involves delivering scalable, high-quality solutions and continuously improving both my technical expertise and English communication skills.',
    },
    stack: [
      { name: 'React', icon: SiReact },
      { name: 'Python', icon: SiPython },
      { name: 'React Native', icon: SiReact },
      { name: 'Storybook', icon: SiStorybook },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Figma', icon: SiFigma },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'TypeScript', icon: SiTypescript },
    ],
    startYear: 2025,
    endYear:   null,
  },
  {
    period:   { pt: 'Novembro 2026 — Atualmente', en: 'November 2026 — Present' },
    role:     { pt: 'Desenvolvedor Back-End', en: 'Back-End Developer' },
    company:  'Banese – Banco do Estado de Sergipe',
    location: 'Aracaju, Sergipe',
    description: {
      pt: 'Atualmente, atuo no time de Back-End do Banese, participando do desenvolvimento e manutenção de soluções e sistemas bancários. Trabalho com Java e Spring Boot, contribuindo para a implementação de funcionalidades, construção de APIs e desenvolvimento de soluções robustas e escaláveis.',
      en: 'I am currently part of the Back-End team at Banese, working on the development and maintenance of banking systems and solutions. I work with Java and Spring Boot, contributing to feature implementation, API development, and the delivery of robust and scalable solutions.',
    },
    stack: [
      { name: 'Java', icon: SiOpenjdk },
      { name: 'Spring Boot', icon: SiSpringboot },
    ],
    startYear: 2026,
    endYear:   null,
  },
]

/** Current year, used as the end bound for ongoing roles. */
const currentYear = new Date().getFullYear()

/** True when the role was active at any point during `year`. */
export function coversYear(experience: Experience, year: number): boolean {
  const end = experience.endYear ?? Math.max(currentYear, experience.startYear)
  return experience.startYear <= year && year <= end
}

/** Every year covered by at least one role, most recent first. */
export const experienceYears: number[] = Array.from(
  new Set(
    experienceData.flatMap((experience) => {
      const end = experience.endYear ?? Math.max(currentYear, experience.startYear)
      const years: number[] = []
      for (let year = experience.startYear; year <= end; year++) years.push(year)
      return years
    }),
  ),
).sort((a, b) => b - a)