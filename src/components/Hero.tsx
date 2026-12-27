import { Icon, type IconName } from './Icon'

// Assembled at runtime so the full mailto address is not in the page source.
const email = ['info', 'raphaelmack.com'].join(String.fromCharCode(64))

const links: { label: string; href: string; icon: IconName }[] = [
  { label: 'E-Mail', href: `mailto:${email}`, icon: 'envelope' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raphaelmack/', icon: 'linkedin' },
  { label: 'Xing', href: 'https://www.xing.com/profile/Raphael_Mack2', icon: 'xing' },
]

export function Hero() {
  return (
    <main id="home" className="hero">
      <div className="hero__content">
        <h1>
          <b>//</b> Raphael <strong>Mack</strong>
        </h1>
        <p>Passionate about creating tech products customers love.</p>
        <div className="social">
          {links.map(({ label, href, icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
              <Icon name={icon} />
            </a>
          ))}
        </div>
      </div>
    </main>
  )
}
