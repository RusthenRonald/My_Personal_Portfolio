import { type IconType } from 'react-icons'
import { Braces, FolderTree, Layers, Layers3, Webhook, Repeat } from 'lucide-react'
import {
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPython,
  SiReact,
  SiShopify,
  SiStorybook,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'

export type Skill = {
  name: string
  icon: IconType
}

export type SkillCategory = {
  key:    string
  tag:    string
  items:  Skill[]
}

export const skillsData: SkillCategory[] = [
  {
    key:   'front',
    tag:   'front-end',
    items: [
      { name: 'HTML',         icon: SiHtml5 },
      { name: 'CSS',          icon: FaCss3Alt },
      { name: 'JavaScript',   icon: SiJavascript },
      { name: 'React',        icon: SiReact },
      { name: 'React Native', icon: SiReact },
      { name: 'Vite',         icon: SiVite },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Storybook',    icon: SiStorybook },
      { name: 'Shopify',      icon: SiShopify },
      { name: 'Liquid',       icon: Braces },
    ],
  },
  {
    key:   'back',
    tag:   'back-end',
    items: [
      { name: 'Python',   icon: SiPython },
      { name: 'FastAPI',  icon: SiFastapi },
      { name: 'REST API', icon: Webhook },
    ],
  },
  {
    key:   'db',
    tag:   'database',
    items: [
      { name: 'MySQL',   icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    key:   'tools',
    tag:   'tools',
    items: [
      { name: 'Git',     icon: SiGit },
      { name: 'GitHub',  icon: SiGithub },
      { name: 'Docker',  icon: SiDocker },
      { name: 'Figma',   icon: SiFigma },
      { name: 'VS Code', icon: VscVscode },
    ],
  },
  {
    key:   'architecture',
    tag:   'architecture',
    items: [
      { name: 'MVVM', icon: Layers },
      { name: 'FSD',  icon: FolderTree },
      { name: 'Layered Architecture', icon: Layers3 },
    ],
  },
  {
    key:   'agile',
    tag:   'agile',
    items: [
      { name: 'Scrum', icon: Repeat },
    ],
  },
]
