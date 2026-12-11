export const RESUME_PT = '/curriculo-rusthen-ronald.pdf'
export const RESUME_EN = '/resume-rusthen-ronald.pdf'

export function resumeHrefFor(language: string): string {
  return language.startsWith('pt') ? RESUME_PT : RESUME_EN
}
