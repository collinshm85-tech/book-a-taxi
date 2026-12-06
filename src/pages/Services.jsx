import { Link } from 'react-router-dom'
import RideOptions from '../components/RideOptions'

function Services() {
  return (
    <section className="container page">
      <h1>Services</h1>
      <p className="page-intro">Choose the ride that fits your trip.</p>
      <h2 className="visually-hidden">Ride options</h2>
      <RideOptions />
      <Link className="button button-primary page-action" to="/book">
        Book a Ride <span aria-hidden="true">↗</span>
      </Link>
    </section>
  )
}

export default Services
