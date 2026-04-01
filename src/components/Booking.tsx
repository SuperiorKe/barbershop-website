import { useState } from 'react'
import type { FormEvent } from 'react'

export default function Booking() {
  const [form, setForm] = useState({ name: '', service: '', date: '', time: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="booking" className="booking">
        <h2>Booking Confirmed!</h2>
        <p>Thanks, {form.name}! We'll see you on {form.date} at {form.time}.</p>
        <button className="btn" onClick={() => setSubmitted(false)}>Book Again</button>
      </section>
    )
  }

  return (
    <section id="booking" className="booking">
      <h2>Book an Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          required
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select
          required
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
        >
          <option value="">Select a Service</option>
          <option>Classic Haircut</option>
          <option>Beard Trim</option>
          <option>Hot Towel Shave</option>
          <option>Hair & Beard Combo</option>
        </select>
        <input
          required
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <input
          required
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />
        <button type="submit" className="btn">Confirm Booking</button>
      </form>
    </section>
  )
}
