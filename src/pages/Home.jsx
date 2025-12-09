import { Link } from 'react-router-dom';
import logo from '../assets/logo2.jpg';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>
              Join Our <span>Competitive</span> Youth Track Team!
            </h1>
            <p>
              Looking for a sport that builds endurance, teamwork, and resilience?
              Join our youth track team and compete with top athletes from across
              Southwest Florida — with opportunities to advance to state and national-level meets!
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary">
                Register Now
              </Link>
              <Link to="/about" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img src={logo} alt="SV Performance" className="hero-logo" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <div className="container">
          <h2 className="section-title">
            Why Choose <span>SV Performance</span>?
          </h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">I</div>
              <h3>Olympic-Level Coaching</h3>
              <p>
                Train with Coach Sam Vazquez, a 2012 London Olympian in the 1500 meters
                with years of competitive experience.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">II</div>
              <h3>Competitive Opportunities</h3>
              <p>
                Compete at local, state, and national levels through USATF and AAU
                sanctioned meets.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">III</div>
              <h3>Character Development</h3>
              <p>
                Build discipline, grit, and confidence in a fun, supportive team
                environment.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">IV</div>
              <h3>Team Environment</h3>
              <p>
                Train alongside like-minded athletes who push and encourage each
                other to succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="section" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container">
          <h2 className="section-title">
            Season <span>Details</span>
          </h2>
          <div className="details-grid">
            <div className="detail-card">
              <div className="detail-icon">01</div>
              <h3>Season Dates</h3>
              <p>January – June (July for Nationals)</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">02</div>
              <h3>Practice Times</h3>
              <p>Mondays & Wednesdays 6pm + some weekend sessions</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">03</div>
              <h3>Location</h3>
              <p>Estero Community Park</p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">04</div>
              <h3>Season Cost</h3>
              <p>$250 (race fees shared among athletes)</p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">
            What's <span>Included</span>
          </h2>
          <div className="included-list">
            <div className="included-item">
              <div className="included-icon">+</div>
              <div>Official Racing Singlet</div>
            </div>
            <div className="included-item">
              <div className="included-icon">+</div>
              <div>Practice Performance Shirt</div>
            </div>
            <div className="included-item">
              <div className="included-icon">+</div>
              <div>Training in a Fun, Team Environment</div>
            </div>
            <div className="included-item">
              <div className="included-icon">+</div>
              <div>50+ Hours of Expert Coaching</div>
            </div>
            <div className="included-item">
              <div className="included-icon">+</div>
              <div>Personalized Team Water Bottle</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section"
        style={{
          background: 'var(--gradient-copper)',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            Ready to Run?
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
            Open to competitive boys and girls in 1st–5th grade.
          </p>
          <Link
            to="/register"
            className="btn"
            style={{ backgroundColor: 'white', color: 'var(--primary-dark)' }}
          >
            Register Today
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
