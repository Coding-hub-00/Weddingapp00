import React, { useState, useEffect } from 'react';
import axios from 'axios';

const News = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await axios.get('/api/news');
      setArticles(response.data);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading latest dental health news...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="text-center mb-5">
            <h1>
              <i className="fas fa-newspaper me-2"></i>
              Dental Health News & Research
            </h1>
            <p className="lead">
              Stay updated with the latest developments in dental health and oral care
            </p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {articles.map((article, index) => (
          <div key={index} className="col-lg-4 col-md-6">
            <div className="card news-card h-100">
              {article.urlToImage && (
                <img 
                  src={article.urlToImage} 
                  className="card-img-top" 
                  alt={article.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{article.title}</h5>
                <p className="card-text flex-grow-1">
                  {article.description || 'No description available.'}
                </p>
                <div className="mt-auto">
                  <small className="text-muted">
                    <i className="fas fa-calendar me-1"></i>
                    {formatDate(article.publishedAt)}
                  </small>
                  <div className="mt-2">
                    <a 
                      href={article.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Read Full Article
                      <i className="fas fa-external-link-alt ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {articles.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-newspaper fa-3x text-muted mb-3"></i>
          <h3>No articles available</h3>
          <p className="text-muted">Please check back later for the latest dental health news.</p>
        </div>
      )}

      {/* Additional Health Tips Section */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="card bg-light">
            <div className="card-body">
              <h3 className="card-title">
                <i className="fas fa-lightbulb me-2"></i>
                Quick Health Tips
              </h3>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="d-flex align-items-start">
                    <i className="fas fa-tooth text-primary me-3 mt-1"></i>
                    <div>
                      <h6>Brush Properly</h6>
                      <small>Use fluoride toothpaste and brush for at least 2 minutes, twice daily.</small>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-start">
                    <i className="fas fa-apple-alt text-success me-3 mt-1"></i>
                    <div>
                      <h6>Eat Healthy</h6>
                      <small>Limit sugary snacks and drinks. Choose tooth-friendly foods like fruits and vegetables.</small>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-start">
                    <i className="fas fa-user-md text-info me-3 mt-1"></i>
                    <div>
                      <h6>Regular Checkups</h6>
                      <small>Visit your dentist every 6 months for professional cleaning and examination.</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;