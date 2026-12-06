import { useState } from 'react'
import { rideServices } from '../rideServices'

const textFields = [
  { name: 'customerName', label: 'Customer name', placeholder: 'e.g. Jordan Lee', autoComplete: 'name' },
  { name: 'pickup', label: 'Pickup location', placeholder: 'e.g. 123 Main Street' },
  { name: 'dropOff', label: 'Drop-off location', placeholder: 'e.g. Union Station' },
]

function FieldError({ name, message }) {
  return <p className="field-error" id={name + '-error'}>{message}</p>
}

function BookRide() {
  const [form, setForm] = useState({
    customerName: '',
    pickup: '',
    dropOff: '',
    service: '',
    pickupTime: '',
  })
  const [errors, setErrors] = useState({})
  const [booking, setBooking] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setBooking(null)
  }

  function fieldProps(name) {
    return {
      id: name,
      name,
      value: form[name],
      onChange: handleChange,
      required: true,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const customerName = form.customerName.trim()
    const pickup = form.pickup.trim()
    const dropOff = form.dropOff.trim()
    const pickupTime = new Date(form.pickupTime)
    const nextErrors = {}

    if (!customerName) nextErrors.customerName = 'Enter your name.'
    if (!pickup) nextErrors.pickup = 'Enter a pickup location.'
    if (!dropOff) nextErrors.dropOff = 'Enter a drop-off location.'
    if (!form.service) nextErrors.service = 'Choose a ride service.'
    if (Number.isNaN(pickupTime.getTime())) {
      nextErrors.pickupTime = 'Enter a pickup date and time.'
    } else if (pickupTime.getTime() <= Date.now()) {
      nextErrors.pickupTime = 'Choose a pickup date and time in the future.'
    }

    setErrors(nextErrors)
    setBooking(null)

    if (Object.keys(nextErrors).length > 0) return

    setBooking({
      customerName,
      pickup,
      dropOff,
      service: form.service,
      pickupTime: pickupTime.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }),
    })
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <section className="container page booking-page">
      <h1>Book a Ride</h1>
      <p className="page-intro">Enter your trip details to make a demo booking.</p>

      <form className="panel booking-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {textFields.map(({ name, label, placeholder, autoComplete }) => (
            <div className={'field' + (name === 'customerName' ? ' field-wide' : '')} key={name}>
              <label htmlFor={name}>{label}</label>
              <input type="text" placeholder={placeholder} autoComplete={autoComplete} {...fieldProps(name)} />
              <FieldError name={name} message={errors[name]} />
            </div>
          ))}

          <div className="field">
            <label htmlFor="service">Ride service</label>
            <select {...fieldProps('service')}>
              <option value="">Choose a service</option>
              {rideServices.map((service) => (
                <option key={service.name} value={service.name}>{service.name}</option>
              ))}
            </select>
            <FieldError name="service" message={errors.service} />
          </div>

          <div className="field">
            <label htmlFor="pickupTime">Pickup date and time</label>
            <input type="datetime-local" {...fieldProps('pickupTime')} />
            <FieldError name="pickupTime" message={errors.pickupTime} />
          </div>
        </div>

        <div className="form-actions">
          <button className="button button-primary" type="submit">
            Submit Demo Booking <span aria-hidden="true">↗</span>
          </button>
          <p className="form-error" role="alert">{hasErrors ? 'Check the highlighted fields and try again.' : ''}</p>
        </div>
      </form>

      <div role="status">
        {booking && (
          <div className="confirmation">
            <h2>Demo booking confirmed</h2>
            <p>Thanks, {booking.customerName}. Your {booking.service} from {booking.pickup} to {booking.dropOff} is set for {booking.pickupTime} in this demo.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default BookRide
