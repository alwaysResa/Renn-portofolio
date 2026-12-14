import { site } from '../content/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Rendra Adinata</span>
        <span>{site.location}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
