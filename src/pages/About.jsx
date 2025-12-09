import logo from '../assets/logo2.jpg';
import samProfile from '../assets/samprofile.webp';

function About() {
  const values = [
    {
      letter: 'S',
      title: 'Standards',
      description: 'We set and pursue the highest of standards in our training, coaching, and performance.',
    },
    {
      letter: 'T',
      title: 'Teamwork',
      description: 'We foster a supportive environment where athletes push and encourage each other.',
    },
    {
      letter: 'R',
      title: 'Respect',
      description: 'We uphold honesty, sportsmanship, and respect in all aspects of training and competition.',
    },
    {
      letter: 'I',
      title: 'Improvement',
      description: 'We approach every challenge as an opportunity to learn and develop; progress over perfection.',
    },
    {
      letter: 'D',
      title: 'Discipline',
      description: 'We commit to the daily habits, preparation, and focus needed to achieve long-term goals.',
    },
    {
      letter: 'E',
      title: 'Effort',
      description: 'We bring our best to every practice, every rep, and every race; knowing that how we show up determines how we finish!',
    },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Mission Section */}
      <section className="section">
        <div className="container">
          <h1 className="section-title">
            About <span>SV Performance</span>
          </h1>
          <div className="about-content">
            <div className="about-image">
              <img src={logo} alt="SV Performance" className="about-logo" />
            </div>
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>
                At SV Performance Training, our mission is to develop athletes of all ages
                into strong, resilient, and confident individuals through disciplined
                training, personalized coaching, and a positive team environment.
              </p>
              <p>
                We believe in building not just faster runners, but{' '}
                <span className="highlight">stronger people</span> — both on and off the course.
              </p>
              <p>
                SV Performance Training, LLC is a competitive running and athletic
                performance coaching program based in Southwest Florida. We provide expert
                training for athletes ranging from youth to adults, specializing in
                middle-distance running, speed development, and race preparation.
              </p>
              <p>
                We are proud members of <span className="highlight">USA Track & Field (USATF)</span>{' '}
                and the <span className="highlight">Amateur Athletic Union (AAU)</span>, giving
                our athletes opportunities to compete at local, state, and national levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coach Section */}
      <section className="section" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container">
          <h2 className="section-title">
            Meet <span>Coach Sam</span>
          </h2>
          <div className="about-content" style={{ flexDirection: 'row-reverse' }}>
            <div className="about-image">
              <img src={samProfile} alt="Coach Sam Vazquez" className="about-logo" />
            </div>
            <div className="about-text">
              <h2>Coach Sam Vazquez</h2>
              <p>
                <span className="highlight">2012 London Olympic Games Athlete</span> — 1500 meters
              </p>
              <p>
                Coach Sam Vazquez is an Olympian who participated in the 2012 London Olympic
                Games in the 1500 meters. As an elite middle-distance runner, he brings years
                of competitive and coaching experience to SV Performance Training.
              </p>
              <p>
                Having competed at the NCAA, NAIA, professional, and Olympic levels, Sam has
                developed a deep understanding of training strategies, race tactics, and
                athlete development.
              </p>
              <p>
                As a coach and passionate mentor, Sam focuses on helping athletes unlock
                their potential through structured, science-based training and a supportive,
                motivating environment. Whether working with beginners or national-level
                competitors, Coach Sam's approach combines technical expertise with a
                genuine passion for seeing athletes succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STRIDE Values Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">
            Our <span>STRIDE</span> Core Values
          </h2>
          <div className="values-grid">
            {values.map((value) => (
              <div key={value.letter} className="value-card">
                <h3>
                  <span style={{ fontSize: '1.5rem' }}>{value.letter}</span> — {value.title}
                </h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
