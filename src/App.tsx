import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Nav } from './components/Nav'
import { Principles } from './components/Principles'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Socials } from './components/Socials'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Skills />
        <Principles />
        <Socials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
