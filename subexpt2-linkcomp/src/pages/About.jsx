function About() {
  return (
    <div className="card">
      <h1>About This Experiment</h1>
      
      <h2>Experiment Overview</h2>
      <p>
        This is Experiment 3 from the Full Stack Web Development course. The primary objective 
        is to understand and implement client-side routing using React Router, one of the most 
        popular routing libraries for React applications.
      </p>

      <h2>What We're Learning</h2>
      <ul>
        <li><strong>React Router Fundamentals:</strong> Understanding how to set up and configure routing in React</li>
        <li><strong>Dynamic Navigation:</strong> Creating responsive navigation menus that highlight active pages</li>
        <li><strong>Component Management:</strong> Organizing components as distinct pages/routes</li>
        <li><strong>URL Structure:</strong> Managing browser history and deep linking</li>
        <li><strong>State Management:</strong> Passing data between different pages/routes</li>
      </ul>

      <h2>Technology Stack</h2>
      <div className="feature-list">
        <div className="feature-item">
          <h3>React</h3>
          <p>UI library for building interactive components</p>
        </div>
        <div className="feature-item">
          <h3>React Router</h3>
          <p>Client-side routing solution for React</p>
        </div>
        <div className="feature-item">
          <h3>Vite</h3>
          <p>Fast build tool and development server</p>
        </div>
        <div className="feature-item">
          <h3>CSS3</h3>
          <p>Modern styling with animations and gradients</p>
        </div>
      </div>

      <h2>Learning Outcomes</h2>
      <p>
        After completing this experiment, students will be able to:
      </p>
      <ul>
        <li>Set up React Router in a React application</li>
        <li>Create multiple pages/routes in a SPA</li>
        <li>Navigate between pages using Link components</li>
        <li>Style active navigation links</li>
        <li>Implement nested routing and route parameters</li>
      </ul>
    </div>
  );
}

export default About;
