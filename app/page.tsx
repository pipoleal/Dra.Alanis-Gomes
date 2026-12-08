import Image from "next/image"
import { siteData } from "./data"

export default function Home() {
  const whatsapp = `https://wa.me/${siteData.whatsapp}`
  const links = [
    { label: "Instagram", href: siteData.instagram },
    { label: "Ver Avaliações", href: siteData.googleMaps },
    { label: "Localização", href: siteData.googleMaps },
  ]
  return (
    <main>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio">{siteData.name}<small>{siteData.cro}</small></a>
          <nav aria-label="Navegação principal">
            <a href="#tratamentos">Tratamentos</a>
            <a className="cta header-cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp</a>
          </nav>
        </div>
      </header>
      <section id="inicio" className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">{siteData.cro}</p>
          <h1>{siteData.name}</h1>
          <span className="gold-rule" aria-hidden="true" />
          <p className="intro">{siteData.subtitle}</p>
          <a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
        <div className="portrait">
          <Image src="/dra-alanis.jpg" alt={siteData.name} fill priority sizes="(max-width: 760px) 90vw, 45vw" className="portrait-image" />
        </div>
      </section>
      <section className="quick-links" aria-label="Links principais">
        <div className="shell link-grid">
          {links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
      <section id="tratamentos" className="treatments">
        <div className="shell">
          <h2>Tratamentos</h2>
          <span className="gold-rule" aria-hidden="true" />
          <div className="service-grid">
            {siteData.services.map((service, i) => (
              <article className="service" key={service.title}>
                <span className="service-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div><a className="brand" href="#inicio">{siteData.name}<small>{siteData.cro}</small></a><address>{siteData.address}</address></div>
          <a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp</a>
        </div>
      </footer>
    </main>
  )
}
