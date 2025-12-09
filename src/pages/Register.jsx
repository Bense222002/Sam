import { useState } from 'react';

function Register() {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    childName: '',
    childGrade: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create mailto link with form data
    const subject = `SV Performance Registration - ${formData.childName}`;
    const body = `
Parent/Guardian Name: ${formData.parentName}
Email: ${formData.email}
Phone: ${formData.phone}
Child's Name: ${formData.childName}
Child's Grade: ${formData.childGrade}

Message:
${formData.message}
    `.trim();

    window.location.href = `mailto:svperformancetraining@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="section">
        <div className="container">
          <h1 className="section-title">
            <span>Register</span> Today
          </h1>

          <div className="contact-content">
            <div className="contact-info">
              <h2>Ready to Run?</h2>
              <p>
                Join our competitive youth track team! Open to boys and girls in
                1st–5th grade who are ready to train, compete, and grow.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">@</div>
                  <div>
                    <strong>Email</strong>
                    <br />
                    <a href="mailto:svperformancetraining@gmail.com">
                      svperformancetraining@gmail.com
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">*</div>
                  <div>
                    <strong>Practice Location</strong>
                    <br />
                    Estero Community Park
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">$</div>
                  <div>
                    <strong>Season Cost</strong>
                    <br />
                    $250 for the season
                    <br />
                    <small>(Race entry fees shared among athletes)</small>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">+</div>
                  <div>
                    <strong>Payment Options</strong>
                    <br />
                    Zelle or Venmo
                    <br />
                    <small>@Samuel-Vazquez-9</small>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '30px' }}>
                <h3 style={{ marginBottom: '15px' }}>Communication</h3>
                <p style={{ color: 'var(--text-light)' }}>
                  After registration, you'll be added to our TeamSnap and WhatsApp
                  channels for schedule updates and team communication.
                </p>
              </div>

              <div style={{ marginTop: '30px' }}>
                <h3 style={{ marginBottom: '15px' }}>Follow Us</h3>
                <p>
                  <a
                    href="https://instagram.com/SVPerformanceTraining"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--primary-color)' }}
                  >
                    @SVPerformanceTraining
                  </a>
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: '20px' }}>Contact Coach Sam</h3>

              <div className="form-group">
                <label htmlFor="parentName">Parent/Guardian Name</label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="childName">Child's Name</label>
                <input
                  type="text"
                  id="childName"
                  name="childName"
                  value={formData.childName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="childGrade">Child's Grade</label>
                <select
                  id="childGrade"
                  name="childGrade"
                  value={formData.childGrade}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '2px solid var(--gray-medium)',
                    borderRadius: '8px',
                    fontSize: '1rem',
                  }}
                >
                  <option value="">Select Grade</option>
                  <option value="1st">1st Grade</option>
                  <option value="2nd">2nd Grade</option>
                  <option value="3rd">3rd Grade</option>
                  <option value="4th">4th Grade</option>
                  <option value="5th">5th Grade</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message (Optional)</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your child's experience or any questions you have..."
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
