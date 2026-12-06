import { rideServices } from '../rideServices'

function RideOptions() {
  return (
    <ul className="ride-grid">
      {rideServices.map((service) => (
        <li className="ride-card" key={service.name}>
          <span className="ride-icon" aria-hidden="true">{service.icon}</span>
          <h3>{service.name}</h3>
          <p>{service.description}</p>
        </li>
      ))}
    </ul>
  )
}

export default RideOptions
