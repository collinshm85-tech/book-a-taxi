import { Link } from 'react-router-dom'
import RideOptions from '../components/RideOptions'
import taxiPhoto from '../assets/city-taxi.jpg'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <h1>Your next ride starts here<span>.</span></h1>
            <p>Book_A_Taxi makes it easy to plan a ride across town, to the airport, or with a group. Try the demo booking in a few simple steps.</p>
            <div className="actions">
              <Link className="button button-primary" to="/book">
                Book a Ride <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline" to="/services">Explore Services</Link>
            </div>
          </div>
          <img className="hero-image" src={taxiPhoto} alt="Yellow taxi on a city street at dusk" />
        </div>
      </section>
      <div className="taxi-stripe" aria-hidden="true" />
      <section className="container ride-section" aria-labelledby="home-services">
        <h2 id="home-services">Find your ride</h2>
        <RideOptions />
      </section>
    </>
  )
}

export default Home
