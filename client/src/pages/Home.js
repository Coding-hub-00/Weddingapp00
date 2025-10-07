import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [dailyTip, setDailyTip] = useState(null);

  useEffect(() => {
    fetchDailyTip();
  }, []);

  const fetchDailyTip = async () => {
    try {
      const response = await axios.get('/api/tips');
      setDailyTip(response.data[0]);
    } catch (error) {
      console.error('Error fetching tip:', error);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="row align-items-center">
              <div className="col-lg-8 mx-auto text-center">
                <div className="professional-badge mb-4 animate-slide-up">
                  Professional Grade Platform
                </div>
                <h1 className="display-2 fw-bold mb-4 animate-slide-up" style={{animationDelay: '0.1s'}}>
                  <span className="gradient-text">SmileCare</span> Professional
                </h1>
                <h2 className="h3 mb-4 animate-slide-up" style={{animationDelay: '0.2s', opacity: 0.95}}>
                  Advanced Oral Health Management Platform
                </h2>
                <p className="lead mb-5 animate-slide-up" style={{animationDelay: '0.3s', maxWidth: '600px', margin: '0 auto 2rem'}}>
                  Leverage cutting-edge technology to monitor, track, and optimize your oral health with our comprehensive digital health solution trusted by dental professionals.
                </p>
                <div className="d-flex gap-3 justify-content-center animate-slide-up" style={{animationDelay: '0.4s'}}>
                  <a href="/tracker" className="btn btn-light btn-lg px-4">
                    <i className="fas fa-analytics me-2"></i>
                    Start Analysis
                  </a>
                  <a href="/symptom-checker" className="btn btn-outline-light btn-lg px-4">
                    <i className="fas fa-user-md me-2"></i>
                    Health Assessment
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Tip Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card card-hover text-center p-4 professional-card">
                <div className="card-body">
                  <h3 className="card-title professional-text mb-3">
                    <i className="fas fa-brain me-2 feature-icon"></i>
                    AI-Powered Daily Insight
                  </h3>
                  {dailyTip ? (
                    <>
                      <h5 className="mb-3">{dailyTip.title}</h5>
                      <p className="lead">{dailyTip.content}</p>
                      <span className="badge bg-secondary">{dailyTip.category}</span>
                    </>
                  ) : (
                    <p>Loading today's tip...</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="stats-card">
                <div className="h2 professional-text mb-2">50K+</div>
                <p className="mb-0 text-muted">Active Users</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stats-card">
                <div className="h2 professional-text mb-2">98%</div>
                <p className="mb-0 text-muted">Success Rate</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stats-card">
                <div className="h2 professional-text mb-2">24/7</div>
                <p className="mb-0 text-muted">Support</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="stats-card">
                <div className="h2 professional-text mb-2">5★</div>
                <p className="mb-0 text-muted">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold professional-text">Professional-Grade Health Tools</h2>
            <p className="lead text-muted">Comprehensive oral health management powered by advanced analytics and AI</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-analytics feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Advanced Analytics</h5>
                  <p className="text-muted">Real-time health monitoring with predictive insights and personalized recommendations.</p>
                  <a href="/tracker" className="btn btn-primary">View Analytics</a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-user-md feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Clinical Assessment</h5>
                  <p className="text-muted">AI-powered diagnostic tool with evidence-based recommendations and care pathways.</p>
                  <a href="/symptom-checker" className="btn btn-success">Start Assessment</a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-journal-whills feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Research Hub</h5>
                  <p className="text-muted">Latest clinical research, peer-reviewed studies, and evidence-based practice guidelines.</p>
                  <a href="/news" className="btn btn-info">Access Research</a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-dna feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Precision Nutrition</h5>
                  <p className="text-muted">Personalized dietary recommendations based on oral microbiome analysis and health data.</p>
                  <a href="/nutrition" className="btn btn-warning">Get Plan</a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-network-wired feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Provider Network</h5>
                  <p className="text-muted">Connect with certified dental professionals in our verified network with instant booking.</p>
                  <a href="/dentist-finder" className="btn btn-danger">Find Provider</a>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card card-hover h-100 text-center p-4">
                <div className="card-body">
                  <i className="fas fa-graduation-cap feature-icon mb-3" style={{fontSize: '3rem'}}></i>
                  <h5 className="professional-text">Pediatric Program</h5>
                  <p className="text-muted">Evidence-based pediatric oral health program with behavioral tracking and parent insights.</p>
                  <a href="/kids-guide" className="btn" style={{background: 'var(--gradient-accent)', border: 'none', color: 'white'}}>Access Program</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;