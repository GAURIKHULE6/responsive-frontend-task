function About() {
  return (
    <div className="about-container">
      <h2 className="page-title">About This Project</h2>
      <p className="about-intro">
        This responsive frontend application demonstrates modern UI design,
        component-based architecture, and seamless navigation across devices.
      </p>

      {/* Features */}
      <div className="about-section">
        <h3>✨ Key Features</h3>
        <ul>
          <li>Responsive layout using Flexbox & Grid</li>
          <li>React Router based navigation</li>
          <li>Interactive containers (gallery, analytics, actions)</li>
          <li>Dark mode & user preferences</li>
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="about-section">
        <h3>🛠 Tech Stack</h3>
        <div className="tech-stack">
          <span>React</span>
          <span>Vite</span>
          <span>CSS</span>
          <span>React Router</span>
        </div>
      </div>
    </div>
  );
}

export default About;
