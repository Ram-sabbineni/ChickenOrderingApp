import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>Chicken House</strong>
          <p>Crispy chicken made fresh daily.</p>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Chicken House. All rights reserved.</p>
      </div>
    </footer>
  )
}
