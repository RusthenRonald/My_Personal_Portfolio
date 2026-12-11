import { useEffect, useState } from 'react'

/**
 * Tracks the active theme by watching the `light` class next-themes writes on
 * <html>. Reading the DOM instead of the theme context keeps brand colours
 * correct on first paint, with no mismatch while the theme is resolving.
 */
export default function useIsDark(): boolean {
  const [isDark, setIsDark] = useState(
    () => typeof document === 'undefined' || !document.documentElement.classList.contains('light'),
  )

  useEffect(() => {
    const root = document.documentElement
    const read = () => setIsDark(!root.classList.contains('light'))

    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return isDark
}
