const images = Array.from({ length: 6 }, (_, i) =>
  `https://picsum.photos/seed/barber${i + 1}/400/300`
)

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <h2>Our Work</h2>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <img key={i} src={src} alt={`Barbershop work ${i + 1}`} />
        ))}
      </div>
    </section>
  )
}
