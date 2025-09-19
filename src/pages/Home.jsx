import React from 'react';

function Home() {
  return (
    <div className="container">
      <div className="hero-section">
        <h1>🎯 SEM Campaign Planner</h1>
        <p>Build professional Google Ads campaigns in minutes with AI-powered keyword research</p>
        <a href="/planner" className="cta-button">
          Start Building Your Campaign →
        </a>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '25px',
        marginTop: '40px'
      }}>
        <div className="form-section">
          <h3>🔍 Keyword Research</h3>
          <p>Discover high-performing keywords using Google Keyword Planner API with real search volumes and competition data.</p>
        </div>
        
        <div className="form-section">
          <h3>🎯 Smart Ad Groups</h3>
          <p>Automatically organize keywords into logical ad groups with suggested match types and CPC recommendations.</p>
        </div>
        
        <div className="form-section">
          <h3>🚀 Campaign Themes</h3>
          <p>Generate Performance Max campaign themes and Shopping campaign strategies based on your business goals.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;