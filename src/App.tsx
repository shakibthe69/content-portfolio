import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUp, Mail, Phone, MapPin, Copy, Check, Play } from 'lucide-react'
import VideoModal from './components/VideoModal'
import { projects, type Project } from './data'
import './App.css'

const socials = {
  instagram: 'https://www.instagram.com/i__shakib_/',
  facebook: 'https://www.facebook.com/profile.php?id=61596392776305',
  linkedin: 'https://linkedin.com/in/shakib-ahmed-a83bb2434',
  github: 'https://github.com/shakibthe69',
}

function SocialIcon({ label }: { label: 'IG' | 'IN' | 'FB' | 'GH' | 'MAIL' }) {
  return <span aria-hidden="true">{label}</span>
}

function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const copyEmail = async () => {
    await navigator.clipboard.writeText('shakibthe69@gmail.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const navLinks = ['Home', 'Work', 'About', 'Skills', 'Contact']

  return (
    <>
      <nav className={scrolled ? 'navbar scrolled' : 'navbar'} aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>SHAKIB AHMED</a>
        <button className={menuOpen ? 'menu-toggle open' : 'menu-toggle'} type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navLinks.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow">Creative media / Dhaka</p>
            <h1><span>MD SHAKIB</span><strong>AHMED</strong></h1>
            <h2>Turning Ideas Into <em>Visual Stories.</em></h2>
            <p className="hero-description">Documentary filmmaker, visualizer, and content creator crafting cinematic stories, meaningful visuals, and engaging experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore My Work <ArrowDown size={16} /></a>
              <a className="button button-ghost" href="#contact">Let's Collaborate</a>
            </div>
            <div className="social-row">
              <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon label="IG" /></a>
              <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon label="IN" /></a>
              <a href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon label="FB" /></a>
              <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon label="GH" /></a>
            </div>
          </motion.div>
          <motion.div className="hero-image" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <img src="./images/profile/shakib-portrait.jpg" alt="MD Shakib Ahmed" />
          </motion.div>
          <a className="scroll-cue" href="#work" aria-label="Scroll to selected work"><span>SCROLL</span><ArrowDown /></a>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading">
            <p className="eyebrow">01 / Selected work</p>
            <h2>Frames That <em>Speak.</em></h2>
          </div>

          {projects.filter((project) => project.featured).map((project) => (
            <button className="featured-project" type="button" key={project.title} onClick={() => setActiveProject(project)} aria-label={`Play ${project.title}`}>
              <div className="featured-image">
                <img src={project.thumbnail} alt={project.title} loading="lazy" />
                <span className="play-button"><Play fill="currentColor" /></span>
              </div>
              <div className="featured-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p>{project.description}</p>
                <span className="text-link">Watch Documentary <ArrowDown size={15} /></span>
              </div>
            </button>
          ))}

          <div className="project-grid">
            {projects.filter((project) => !project.featured).map((project, index) => (
              <motion.button className={`project-card project-card-${index + 1}`} type="button" key={project.title} onClick={() => setActiveProject(project)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} aria-label={`Play ${project.title}`}>
                <div className="card-image">
                  <img src={project.thumbnail} alt={project.title} loading="lazy" />
                  <span className="card-play"><Play fill="currentColor" /></span>
                </div>
                <div className="card-copy">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-image"><img src="./images/profile/shakib-portrait.jpg" alt="Portrait of MD Shakib Ahmed" loading="lazy" /></div>
          <div className="about-copy">
            <p className="eyebrow">02 / About</p>
            <h2>Behind The <em>Stories</em></h2>
            <p>I am MD Shakib Ahmed, a creative media enthusiast with a passion for documentary filmmaking, visual storytelling, promotional content, and performance.</p>
            <p>My creative journey includes documentary production, promotional videos, dance performances, and digital content creation. I enjoy exploring real-life stories, developing visual concepts, planning scenes, and transforming ideas into engaging visual experiences.</p>
            <blockquote>“Every frame has a story, and every story deserves thoughtful presentation.”</blockquote>
            <a className="button button-primary" href="./MD_Shakib_Ahmed_Creative_CV.pdf" download>Download CV</a>
          </div>
        </section>

        <section className="experience-section">
          <div className="section-heading">
            <p className="eyebrow">03 / Experience</p>
            <h2>Creative <em>Experience</em></h2>
          </div>
          <div className="timeline">
            <article>
              <span>Leadership</span>
              <h3>Short Film Head</h3>
              <p className="muted">United International University Theatre and Film Club</p>
              <p>Contributed to creative leadership and short-film activities, supporting visual concepts, storytelling, and creative production.</p>
            </article>
            <article>
              <span>Creative Role</span>
              <h3>Visualizer &amp; Content Creator</h3>
              <p className="muted">UIU Theatre &amp; Film Club · Chef's Table</p>
              <p>Worked on creative concepts, visual presentation, and promotional storytelling to communicate ideas through video.</p>
            </article>
          </div>
        </section>

        <section className="documentary-section">
          <div>
            <p className="eyebrow">04 / Documentary</p>
            <h2>Stories Beyond <em>The Frame</em></h2>
          </div>
          <div className="documentary-list">
            {['Documentary concept development', 'Research and story planning', 'Interview planning', 'Real-world footage collection', 'Stakeholder interviews', 'Scene sequencing', 'Voice-over and narrative development', 'Visual storytelling'].map((item, index) => (
              <p key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</p>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">05 / Capabilities</p>
            <h2>Skills &amp; <em>Practice</em></h2>
          </div>
          <div className="skills-grid">
            <div><h3>Creative</h3><p>Documentary Filmmaking · Visual Storytelling · Content Creation · Creative Direction · Promotional Video Production · Interview Planning · Dance &amp; Stage Performance · Short-Form Video · AI-Assisted Content</p></div>
            <div><h3>Tools</h3><p>CapCut · Figma · ChatGPT · Google Gemini</p></div>
            <div><h3>Technical</h3><p>Python · JavaScript · React · React Native · Git · GitHub</p></div>
          </div>
          <div className="education">
            <h3>Education &amp; Recognition</h3>
            <div><strong>BSc in Computer Science &amp; Engineering</strong><span>United International University · Data Science · 3.575 / 4.00</span></div>
            <div><strong>HSC</strong><span>Government Science College · GPA 5.00</span></div>
            <div><strong>SSC</strong><span>HF Modern High School · GPA 5.00</span></div>
            <p className="achievements">25% Academic Tuition Waiver · MediTalk and Kaser Dokan selected for Project Showcase · Build with Gemma AI Innovation Challenge 2026</p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">06 / Contact</p>
          <h2>Have a Story <em>to Tell?</em></h2>
          <p className="contact-lead">Let's collaborate and create something meaningful.</p>
          <div className="contact-grid">
            <div className="contact-details">
              <a href="mailto:shakibthe69@gmail.com"><Mail />shakibthe69@gmail.com</a>
              <a href="tel:+8801701660169"><Phone />+880 1701 660 169</a>
              <p><MapPin />Mohammadpur, Dhaka, Bangladesh</p>
              <button type="button" onClick={copyEmail}>{copied ? <Check /> : <Copy />}{copied ? 'Email copied' : 'Copy email'}</button>
            </div>
            <form action="mailto:shakibthe69@gmail.com" method="post" encType="text/plain">
              <label>Name<input name="name" type="text" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Subject<input name="subject" type="text" required /></label>
              <label>Message<textarea name="message" rows={4} required /></label>
              <button className="button button-primary" type="submit">Send via Email</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div><a className="brand" href="#home">MD SHAKIB AHMED</a><p>Creating stories through visuals, movement, and meaningful experiences.</p></div>
        <div className="footer-socials">
          <a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon label="IG" /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon label="IN" /></a>
          <a href={socials.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon label="FB" /></a>
          <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><SocialIcon label="GH" /></a>
          <a href="mailto:shakibthe69@gmail.com" aria-label="Email"><Mail /></a>
        </div>
        <p>© {new Date().getFullYear()} MD Shakib Ahmed</p>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp /></a>
      </footer>

      <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}

export default App
