export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>✂ BarberCo</h3>
        <p>123 Main Street, Downtown</p>
        <p>📞 (555) 123-4567</p>
      </div>
      <div>
        <h4>Hours</h4>
        <p>Mon–Fri: 9am – 7pm</p>
        <p>Sat: 9am – 5pm</p>
        <p>Sun: Closed</p>
      </div>
      <p className="copy">© {new Date().getFullYear()} BarberCo. All rights reserved.</p>
    </footer>
  )
}
