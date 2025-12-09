function Schedule() {
  const meets = [
    {
      date: '1/18',
      event: 'Jimmy Carnes Youth Track and Field Meet 2026',
      type: 'Indoor',
      location: 'Gainesville',
    },
    {
      date: '2/8',
      event: 'FLYRA Indoor Championships',
      type: 'Indoor',
      location: 'Gainesville',
    },
    {
      date: '2/21',
      event: 'Early Season FLYRA Qualifier',
      type: 'Outdoor',
      location: 'Wildwood',
    },
    {
      date: '3/21',
      event: 'Ansin Sports Complex Youth Outdoor Challenge',
      type: 'Outdoor',
      location: 'Miramar',
    },
    {
      date: 'TBD (~4/5)',
      event: 'GCR Youth Track Meet',
      type: 'Outdoor',
      location: 'Naples',
    },
    {
      date: '5/16-17',
      event: 'FLYRA State Championship',
      type: 'Outdoor',
      location: 'Bradenton',
    },
    {
      date: 'TBD',
      event: 'AAU District Qualifier',
      type: 'Outdoor',
      location: 'TBD',
    },
    {
      date: 'TBD',
      event: 'AAU Regional Qualifier',
      type: 'Outdoor',
      location: 'Miramar',
    },
    {
      date: 'TBD',
      event: 'AAU Jr Olympic Championships',
      type: 'Outdoor',
      location: 'Des Moines, Iowa',
      highlight: true,
    },
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="section">
        <div className="container">
          <h1 className="section-title">
            2026 <span>Meet Schedule</span>
          </h1>
          <p style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--text-light)' }}>
            * Schedules and practices are TBD and updated as season progresses.
          </p>

          <table className="schedule-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Event</th>
                <th>Type</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {meets.map((meet, index) => (
                <tr
                  key={index}
                  style={meet.highlight ? { fontStyle: 'italic' } : {}}
                >
                  <td>{meet.date}</td>
                  <td>{meet.event}</td>
                  <td>
                    <span className={`badge badge-${meet.type.toLowerCase()}`}>
                      {meet.type}
                    </span>
                  </td>
                  <td>{meet.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Season Info */}
      <section className="section" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container">
          <h2 className="section-title">
            Season <span>Information</span>
          </h2>
          <div className="details-grid">
            <div className="detail-card">
              <div className="detail-icon">01</div>
              <h3>Season Duration</h3>
              <p>January – June</p>
              <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>
                (Through July for Nationals)
              </p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">02</div>
              <h3>Practice Schedule</h3>
              <p>Mondays & Wednesdays at 6pm</p>
              <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>
                + Some Saturday/Sunday morning sessions
              </p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">03</div>
              <h3>Practice Location</h3>
              <p>Estero Community Park</p>
              <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>
                Southwest Florida
              </p>
            </div>
            <div className="detail-card">
              <div className="detail-icon">04</div>
              <h3>Competition Levels</h3>
              <p>Local, State & National</p>
              <p style={{ fontSize: '0.9rem', marginTop: '5px' }}>
                USATF & AAU Sanctioned
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Schedule;
