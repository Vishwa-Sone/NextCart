import { Link } from 'react-router-dom'

const imageUrl = (photoId, width = 1000) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`

const values = [
  {
    number: '01',
    title: 'Thoughtfully selected',
    text: 'Every piece earns its place through quality, usefulness, and lasting style.',
  },
  {
    number: '02',
    title: 'Made for real life',
    text: 'We choose essentials that feel good, work hard, and fit naturally into your day.',
  },
  {
    number: '03',
    title: 'Joyfully discovered',
    text: 'Shopping should feel inspiring, personal, and refreshingly simple.',
  },
]

const About = () => {
  document.title = 'About | NextCart'

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-copy">
          <p className="about-eyebrow">The NextCart story</p>
          <h1>Good finds for<br /><em>everyday living.</em></h1>
          <p className="about-hero-description">
            We curate considered products that bring a little more ease,
            beauty, and personality to the things you use every day.
          </p>
          <Link className="about-button" to="/usersportal/products">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="about-hero-gallery" aria-label="A glimpse into the NextCart world">
          <figure className="about-gallery-main">
            <img
              src={imageUrl('photo-1529139574466-a303027c1d8b', 1200)}
              alt="Modern fashion collection"
              fetchPriority="high"
            />
          </figure>
          <figure className="about-gallery-small about-gallery-small-top">
            <img
              src={imageUrl('photo-1523275335684-37898b6baf30', 600)}
              alt="Minimal everyday accessory"
            />
          </figure>
          <figure className="about-gallery-small about-gallery-small-bottom">
            <img
              src={imageUrl('photo-1616486338812-3dadae4b4ace', 600)}
              alt="Warm modern interior"
            />
          </figure>
          <span className="about-gallery-mark" aria-hidden="true">N</span>
        </div>
      </section>

      <section className="about-intro">
        <p className="about-eyebrow">A simpler way to shop</p>
        <h2>
          We believe the best finds are the ones you’ll keep
          <span> coming back to.</span>
        </h2>
        <div className="about-intro-grid">
          <p>
            NextCart began with a simple idea: make everyday shopping feel less
            overwhelming and more inspiring. Our collection brings fashion,
            technology, beauty, and home essentials together in one thoughtful place.
          </p>
          <p>
            We look for products with purpose, personality, and staying power—so
            you can spend less time searching and more time enjoying what you find.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="about-story-image">
          <img
            src={imageUrl('photo-1441986300917-64674bd600d8', 1200)}
            alt="The inside of a thoughtfully designed store"
            loading="lazy"
          />
          <div className="about-story-stamp">
            <strong>50k+</strong>
            <span>happy customers</span>
          </div>
        </div>
        <div className="about-story-copy">
          <p className="about-eyebrow">Why we’re here</p>
          <h2>More discovery.<br />Less noise.</h2>
          <p>
            Trends move quickly. We prefer to look beyond them—to find the pieces
            that suit your life today and still feel relevant tomorrow.
          </p>
          <div className="about-stats">
            <div>
              <strong>500+</strong>
              <span>curated finds</span>
            </div>
            <div>
              <strong>30</strong>
              <span>day returns</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>customer rating</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <p className="about-eyebrow">What guides us</p>
          <h2>Our kind of<br /><em>good taste.</em></h2>
        </div>
        <div className="about-values-grid">
          {values.map((value) => (
            <article className="about-value" key={value.number}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div>
          <p className="about-eyebrow">Find your next favorite</p>
          <h2>Something good is waiting.</h2>
        </div>
        <Link className="about-button about-button-light" to="/usersportal/products">
          Start exploring <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default About