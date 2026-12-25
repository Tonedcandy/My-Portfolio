import ransomAnim from './assets/ransom_anim.mp4'
import ransomLast from './assets/ln_anim.mp4'
import awThumb from './assets/aw-thumb.png'
import awExplore from './assets/aw-3.png'
import awWater from './assets/aw-1.png'
import awMap from './assets/aw-2.png'
import csc477 from './assets/csc477.mp4'
import tdVideo from './assets/td_video.mp4'
import deloitteLogo from './assets/deloitte.png'
import calPolyLogo from './assets/calpoly.webp'
import './App.css'
import { useState, useEffect } from 'react'




const PROJECTS = [
  {
    title: 'Adapting Waterfronts',
    description:
      'AR iOS walkthrough app exploring sea-level rise across 10 San Francisco Bay Area locations.',
    tags: ['Unity', 'C#', 'ARKit', 'Vuforia', 'SQL'],
    carousel: [awThumb, awExplore, awWater, awMap],
    href: 'https://apps.apple.com/us/app/adapting-waterfronts/id6762491247',
  },
  {
    title: 'The Flower Thing',
    trademark: true,
    description:
      'Gesture-controlled spatial installation procedurally generating plant growth and flower blooming via L-systems and MediaPipe hand tracking.',
    tags: ['TouchDesigner', 'MediaPipe', 'L-System'],
    video: tdVideo,
    href: 'https://github.com/Tonedcandy/CSC-500-Directed-Study',
    report: '/reports/algorithmic-plant-generation-with-l-systems.pdf',
  },
  {
    title: 'Mapping Protestantism in the United States',
    description:
      'An interactive exploration of the geographic distribution of Protestant denominations across the United States through maps and charts.',
    tags: ['React', 'TypeScript', 'Tailwind', 'SQL'],
    video: csc477,
    href: 'https://csc-477-final-proj.vercel.app/',
  },
]

function UsFlagIcon() {
  return (
    <svg
      className="nav-flag"
      width="22"
      height="15"
      viewBox="0 0 19 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="19" height="13" fill="#B22234" />
      <rect y="1" width="19" height="1" fill="#F5F5F5" />
      <rect y="3" width="19" height="1" fill="#F5F5F5" />
      <rect y="5" width="19" height="1" fill="#F5F5F5" />
      <rect y="7" width="19" height="1" fill="#F5F5F5" />
      <rect y="9" width="19" height="1" fill="#F5F5F5" />
      <rect y="11" width="19" height="1" fill="#F5F5F5" />
      <rect width="8" height="7" fill="#3C3B6E" />
      <circle cx="1.6" cy="1.6" r="0.45" fill="#F5F5F5" />
      <circle cx="4" cy="1.6" r="0.45" fill="#F5F5F5" />
      <circle cx="6.4" cy="1.6" r="0.45" fill="#F5F5F5" />
      <circle cx="2.8" cy="3.5" r="0.45" fill="#F5F5F5" />
      <circle cx="5.2" cy="3.5" r="0.45" fill="#F5F5F5" />
      <circle cx="1.6" cy="5.4" r="0.45" fill="#F5F5F5" />
      <circle cx="4" cy="5.4" r="0.45" fill="#F5F5F5" />
      <circle cx="6.4" cy="5.4" r="0.45" fill="#F5F5F5" />
    </svg>
  )
}

function ProjectCarousel({ slides, title, href }) {
  const [index, setIndex] = useState(0)

  const prevIndex = index === 0 ? slides.length - 1 : index - 1
  const nextIndex = index === slides.length - 1 ? 0 : index + 1

  const prev = () => setIndex(prevIndex)
  const next = () => setIndex(nextIndex)

  return (
    <div className="project-carousel">
      <img
        src={slides[index]}
        alt=""
        aria-hidden="true"
        className="carousel-backdrop"
      />

      <div className="carousel-stage">
        <button
          type="button"
          className="carousel-peek"
          onClick={prev}
          aria-label="Previous slide"
        >
          <img src={slides[prevIndex]} alt="" loading="lazy" />
        </button>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="carousel-slide-link"
          aria-label={`Open ${title}`}
        >
          <img
            src={slides[index]}
            alt={`${title} screen ${index + 1}`}
            loading="lazy"
          />
        </a>

        <button
          type="button"
          className="carousel-peek"
          onClick={next}
          aria-label="Next slide"
        >
          <img src={slides[nextIndex]} alt="" loading="lazy" />
        </button>
      </div>

      <button
        type="button"
        className="carousel-btn carousel-prev"
        onClick={prev}
        aria-label="Previous slide"
      >
        ‹
      </button>

      <button
        type="button"
        className="carousel-btn carousel-next"
        onClick={next}
        aria-label="Next slide"
      >
        ›
      </button>

      <div className="carousel-dots" role="tablist" aria-label={`${title} slides`}>
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={`carousel-dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-selected={i === index}
          />
        ))}
      </div>
    </div>
  )
}
const FAVICON_FRAMES = Array.from({ length: 26 }, (_, i) => `/M${i + 1}.png`)
function App() {
  useEffect(() => {
    let cancelled = false
    let timerId = null

    const link =
      document.querySelector("link[rel='icon']") ||
      document.createElement('link')
    link.rel = 'icon'
    link.type = 'image/png'
    if (!link.parentNode) document.head.appendChild(link)

    const blobToDataUrl = (blob) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onloadend = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })

    async function startFaviconLoop() {
      try {
        const dataUrls = await Promise.all(
          FAVICON_FRAMES.map(async (url) => {
            const res = await fetch(url)
            if (!res.ok) throw new Error(`Failed to fetch ${url}`)
            return blobToDataUrl(await res.blob())
          })
        )
        if (cancelled || dataUrls.length === 0) return

        let i = 0
        link.href = dataUrls[0]
        timerId = setInterval(() => {
          i = (i + 1) % dataUrls.length
          link.href = dataUrls[i]
        }, 300)
      } catch {
        // Leave the static /M1.png fallback in place if loading fails
      }
    }

    startFaviconLoop()

    return () => {
      cancelled = true
      if (timerId !== null) clearInterval(timerId)
    }
  }, [])
  return (
    <div className="page">
      <section className="hero">
        <header className="nav">
          <span className="nav-status">
            <UsFlagIcon />
            <span>San Luis Obispo, CA</span>
          </span>

          <nav className="nav-links">
            <a href="#projects" aria-label="Projects" data-label="Projects">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </a>

            <a href="#about" aria-label="About" data-label="About">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6" />
              </svg>
            </a>

            <a href="https://github.com/Tonedcandy" target="_blank" rel="noreferrer" aria-label="GitHub" data-label="GitHub">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            <a href="https://linkedin.com/in/ssmonish" target="_blank" rel="noreferrer" aria-label="LinkedIn" data-label="LinkedIn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </nav>
        </header>

        <div className="hero-masthead">
          <div className="hero-wordmarks">
            <div className="hero-wordmark">
              <video
                src={ransomAnim}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Monish animated wordmark"
              />
            </div>

            <div className="hero-wordmark hero-wordmark--last">
              <video
                src={ransomLast}
                autoPlay
                loop
                muted
                playsInline
                aria-label="Suresh animated wordmark"
              />
            </div>
          </div>

          <p className="hero-role">Software &amp; Data Engineer</p>
        </div>
      </section>

      <section id="projects" className="projects">
        <h2 className="projects-heading">Things I've Built</h2>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-thumb">
                {project.carousel ? (
                  <ProjectCarousel
                    slides={project.carousel}
                    title={project.title}
                    href={project.href}
                  />
                ) : (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="project-thumb-link"
                    aria-label={`Open ${project.title}`}
                  >
                    {project.video ? (
                      <video src={project.video} autoPlay loop muted playsInline />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        style={{
                          objectPosition: project.imagePosition || 'top',
                          objectFit: project.imageFit || 'cover',
                        }}
                      />
                    )}
                  </a>
                )}
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="project-body"
              >
                <div className="project-header">
                  <h3>
                    {project.title}
                    {project.trademark && (
                      <sup className="project-tm" aria-hidden="true">TM</sup>
                    )}
                  </h3>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </a>
              {project.report && (
                <a
                  href={project.report}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-report"
                >
                  The science behind it{' '}
                  <span className="report-pdf">(PDF)</span>
                  <span className="report-arrow" aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <h2 className="about-heading">About</h2>
        <p className="about-intro">
          I'm Monish Suresh. I spent four years building production ETL pipelines, data warehouses, and automation systems before coming back for my M.S. in Computer Science. When I'm not working on data infrastructure, I make iOS AR apps, generative visuals, and interactive data tools. Right now I'm researching indoor AR navigation for my thesis and open to full-time software and data engineering roles.
        </p>

        <div className="about-grid">
          <div className="about-item">
            <div className="about-logo-tile about-logo-tile--deloitte">
              <img src={deloitteLogo} alt="Deloitte" className="about-logo-img" />
            </div>

            <div className="about-content">
              <div className="about-meta-row">
                <span className="about-label">Experience</span>
                <span className="about-meta">2020 - 2024</span>
              </div>
              <h3>Deloitte</h3>
              <p className="about-role">Consultant &amp; Analyst, AI &amp; Data Engineering</p>
              <p className="about-desc">
                Four years in Strategy &amp; Analytics building enterprise data warehouses, ETL pipelines, workload automation, and analytics systems for Fortune 500 financial and energy clients.
              </p>
            </div>
          </div>

          <div className="about-item">
            <div className="about-logo-tile about-logo-tile--calpoly">
              <img src={calPolyLogo} alt="Cal Poly" className="about-logo-img" />
            </div>

            <div className="about-content">
              <div className="about-meta-row">
                <span className="about-label">Education</span>
                <span className="about-meta">Expected May 2027</span>
              </div>
              <h3>Cal Poly, San Luis Obispo</h3>
              <p className="about-role">M.S. in Computer Science · 3.90 GPA</p>
              <p className="about-desc">
                Graduate researcher and student assistant focused on spatial computing, AR systems, interactive data visualization, and full-stack software engineering.
              </p>
              <p className="about-award">
                <a
                  href="https://ceng.calpoly.edu/news/cal-poly-students-awarded-5000-fifth-annual-change-world-systems-thinking-challenge"
                  target="_blank"
                  rel="noreferrer"
                  title="Change the World: The Systems Thinking Challenge"
                >
                  <span className="about-award-rank">1st Place ($5,000)</span>
                  {' · Systems Thinking Challenge · May 2026'}
                  <span className="about-award-arrow" aria-hidden="true">↗</span>
                </a>
              </p>
            </div>

          </div>

        </div>

      </section>
    </div>
  )
}

export default App
