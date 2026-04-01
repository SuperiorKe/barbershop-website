const services = [
  { name: 'Classic Haircut', price: '$25', desc: 'Scissor or clipper cut with a clean finish.' },
  { name: 'Beard Trim', price: '$15', desc: 'Shape and define your beard to perfection.' },
  { name: 'Hot Towel Shave', price: '$30', desc: 'Traditional straight-razor shave experience.' },
  { name: 'Hair & Beard Combo', price: '$35', desc: 'Full cut plus beard grooming package.' },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <h2>Our Services</h2>
      <div className="cards">
        {services.map((s) => (
          <div key={s.name} className="card">
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
            <span className="price">{s.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
