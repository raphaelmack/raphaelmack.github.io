import { useEffect, useState } from 'react'

const HEADER_HEIGHT = 50

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > HEADER_HEIGHT)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'header header--scrolled' : 'header'}>
      <a href="#home">Raphael Mack</a>
    </header>
  )
}
