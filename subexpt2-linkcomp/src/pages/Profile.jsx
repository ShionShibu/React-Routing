function Profile() {
  const studentInfo = {
    name: "Shion Shibu",
    rollNumber: "23Bai70423",
    course: "Full Stack Development",
    experiment: "Experiment 3: Client-Side Routing",
    college: "Chandigarh University",
    batchYear: "2023-2027"
  };

  return (
    <div className="card">
      <h1>Student Profile</h1>
      
      <div className="profile-card">
        <h2 style={{borderBottom: 'none', paddingBottom: 0, marginBottom: 0, color: 'white'}}>Personal Information</h2>
        <div className="profile-info">
          <div className="info-block">
            <div className="info-label">Full Name</div>
            <div className="info-value">{studentInfo.name}</div>
          </div>
          <div className="info-block">
            <div className="info-label">Roll Number</div>
            <div className="info-value">{studentInfo.rollNumber}</div>
          </div>
          <div className="info-block">
            <div className="info-label">College</div>
            <div className="info-value">{studentInfo.college}</div>
          </div>
          <div className="info-block">
            <div className="info-label">Batch Year</div>
            <div className="info-value">{studentInfo.batchYear}</div>
          </div>
        </div>
      </div>

      <h2>Academic Information</h2>
      <div style={{background: '#f7fafc', padding: '20px', borderRadius: '10px'}}>
        <p><strong>Course:</strong> {studentInfo.course}</p>
        <p style={{marginBottom: 0}}><strong>Current Experiment:</strong> {studentInfo.experiment}</p>
      </div>

      <h2>Skills & Technologies</h2>
      <div className="feature-list">
        <div className="feature-item">
          <h3>Frontend</h3>
          <p>React, JavaScript, HTML, CSS, Tailwind CSS</p>
        </div>
        <div className="feature-item">
          <h3>Backend</h3>
          <p>Node.js, Express, MongoDB, REST APIs</p>
        </div>
        <div className="feature-item">
          <h3>Tools & Platforms</h3>
          <p>Git, GitHub, VS Code, Postman</p>
        </div>
        <div className="feature-item">
          <h3>Methodologies</h3>
          <p>Agile, MVC Architecture, RESTful Design</p>
        </div>
      </div>

      <h2>Contact Information</h2>
      <ul>
        <li><strong>Email:</strong> shionshibu0107@gmail.com</li>
        <li><strong>GitHub:</strong> github.com/shionshibu</li>
        <li><strong>LinkedIn:</strong> linkedin.com/in/shionshibu</li>
      </ul>
    </div>
  );
}

export default Profile;
