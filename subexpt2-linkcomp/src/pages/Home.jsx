function Home() {
  return (
    <div className="card">
      <h1>Welcome to React Routing</h1>
      <p>
        This is a modern Single Page Application (SPA) demonstrating client-side routing 
        using React Router. Navigate seamlessly between different pages without full page reloads!
      </p>
      
      <h2>What is Client-Side Routing?</h2>
      <p>
        Client-side routing allows your web application to handle navigation in the browser 
        without making requests to the server. This results in faster page transitions and 
        a more responsive user experience.
      </p>

      <h2>Key Features</h2>
      <div className="feature-list">
        <div className="feature-item">
          <h3>⚡ Fast Navigation</h3>
          <p>Instant page transitions without server requests</p>
        </div>
        <div className="feature-item">
          <h3>🏢 Single Page App</h3>
          <p>Everything loads from one HTML page</p>
        </div>
        <div className="feature-item">
          <h3>🔗 Deep Linking</h3>
          <p>Browser back/forward buttons work perfectly</p>
        </div>
        <div className="feature-item">
          <h3>📱 Responsive Design</h3>
          <p>Beautiful interface on all devices</p>
        </div>
      </div>

      <h2>Getting Started</h2>
      <p>
        Explore the navigation menu above to visit different sections of this application. 
        Each link uses client-side routing powered by React Router.
      </p>
    </div>
  );
}

export default Home;
