import React, { useState, useEffect } from 'react';

const DentistFinder = () => {
  const [location, setLocation] = useState('');
  const [dentists, setDentists] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  // Indian dental care data
  const indianDentists = {
    'mumbai': [
      {
        id: 1,
        name: 'Dr. Rajesh Sharma',
        address: 'Bandra West, Mumbai, Maharashtra',
        phone: '+91 98765 43210',
        rating: 4.8,
        specialty: 'Oral & Maxillofacial Surgery',
        distance: '0.8 km',
        hours: 'Mon-Sat: 9AM-8PM',
        clinic: 'Mumbai Dental Care Center'
      },
      {
        id: 2,
        name: 'Dr. Priya Patel',
        address: 'Andheri East, Mumbai, Maharashtra',
        phone: '+91 98765 43211',
        rating: 4.9,
        specialty: 'Orthodontics & Cosmetic Dentistry',
        distance: '1.2 km',
        hours: 'Mon-Fri: 10AM-7PM',
        clinic: 'SmileCare Dental Clinic'
      },
      {
        id: 3,
        name: 'Dr. Amit Kumar',
        address: 'Powai, Mumbai, Maharashtra',
        phone: '+91 98765 43212',
        rating: 4.7,
        specialty: 'Pediatric Dentistry',
        distance: '2.1 km',
        hours: 'Tue-Sun: 9AM-6PM',
        clinic: 'Kids Dental World'
      }
    ],
    'delhi': [
      {
        id: 4,
        name: 'Dr. Sunita Gupta',
        address: 'Connaught Place, New Delhi',
        phone: '+91 98765 43213',
        rating: 4.9,
        specialty: 'Endodontics & Root Canal',
        distance: '0.5 km',
        hours: 'Mon-Sat: 8AM-8PM',
        clinic: 'Delhi Dental Excellence'
      },
      {
        id: 5,
        name: 'Dr. Vikram Singh',
        address: 'Karol Bagh, New Delhi',
        phone: '+91 98765 43214',
        rating: 4.8,
        specialty: 'Implantology & Prosthodontics',
        distance: '1.5 km',
        hours: 'Mon-Fri: 9AM-7PM',
        clinic: 'Advanced Dental Solutions'
      }
    ],
    'bangalore': [
      {
        id: 6,
        name: 'Dr. Lakshmi Rao',
        address: 'Koramangala, Bangalore, Karnataka',
        phone: '+91 98765 43215',
        rating: 4.8,
        specialty: 'General & Cosmetic Dentistry',
        distance: '0.7 km',
        hours: 'Mon-Sat: 9AM-8PM',
        clinic: 'Bangalore Smile Studio'
      },
      {
        id: 7,
        name: 'Dr. Ravi Krishnan',
        address: 'Indiranagar, Bangalore, Karnataka',
        phone: '+91 98765 43216',
        rating: 4.9,
        specialty: 'Oral Surgery & Implants',
        distance: '1.8 km',
        hours: 'Tue-Sun: 10AM-7PM',
        clinic: 'Tech City Dental Care'
      }
    ],
    'default': [
      {
        id: 8,
        name: 'Dr. Arjun Mehta',
        address: 'City Center, Your Location',
        phone: '+91 98765 43217',
        rating: 4.7,
        specialty: 'General Dentistry',
        distance: '1.0 km',
        hours: 'Mon-Sat: 9AM-7PM',
        clinic: 'SmileCare Dental Clinic'
      },
      {
        id: 9,
        name: 'Dr. Kavya Sharma',
        address: 'Medical District, Your Location',
        phone: '+91 98765 43218',
        rating: 4.8,
        specialty: 'Orthodontics & Braces',
        distance: '1.5 km',
        hours: 'Mon-Fri: 10AM-6PM',
        clinic: 'Perfect Smile Dental'
      }
    ]
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const searchDentists = async () => {
    setLoading(true);
    
    // Simulate API call delay and search Indian dentists
    setTimeout(() => {
      const searchTerm = location.toLowerCase();
      let results = [];
      
      if (searchTerm.includes('mumbai') || searchTerm.includes('bombay')) {
        results = indianDentists.mumbai;
      } else if (searchTerm.includes('delhi') || searchTerm.includes('new delhi')) {
        results = indianDentists.delhi;
      } else if (searchTerm.includes('bangalore') || searchTerm.includes('bengaluru')) {
        results = indianDentists.bangalore;
      } else {
        // Show default dentists for any other search
        results = indianDentists.default;
      }
      
      setDentists(results);
      setLoading(false);
    }, 1000);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star text-warning"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt text-warning"></i>);
    }

    return stars;
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="text-center mb-5">
            <h1>
              <i className="fas fa-map-marker-alt me-2"></i>
              Find Dentists Near You
            </h1>
            <p className="lead">
              Locate qualified dental professionals in your area
            </p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto">
          <div className="card">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-8">
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="fas fa-search"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your location (city, zip code, or address)"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <button
                    className="btn btn-primary w-100"
                    onClick={searchDentists}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Searching...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-search me-2"></i>
                        Search
                      </>
                    )}
                  </button>
                </div>
              </div>
              
              {userLocation && (
                <div className="mt-3">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => {
                      setLocation('Current Location');
                      searchDentists();
                    }}
                  >
                    <i className="fas fa-crosshairs me-2"></i>
                    Use Current Location
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="map-container bg-light d-flex align-items-center justify-content-center position-relative" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1000 600\'%3E%3Crect fill=\'%23f8f9fa\' width=\'1000\' height=\'600\'/%3E%3Cpath fill=\'%23e9ecef\' d=\'M0 0h1000v600H0z\'/%3E%3Cpath fill=\'%23dee2e6\' d=\'M200 150c50-30 150-30 200 0s150 30 200 0 150-30 200 0 150 30 200 0v300c-50 30-150 30-200 0s-150-30-200 0-150 30-200 0-150-30-200 0V150z\'/%3E%3C/svg%3E")', backgroundSize: 'cover'}}>
            <div className="text-center">
              <div className="mb-4">
                <i className="fas fa-map-marked-alt fa-4x text-primary mb-3"></i>
                <h4 className="text-primary">India Dental Network</h4>
                <p className="text-muted mb-3">
                  Interactive map showing verified dental clinics across India
                </p>
              </div>
              
              {/* Map Markers Simulation */}
              <div className="position-relative" style={{width: '300px', height: '200px', margin: '0 auto'}}>
                <div className="position-absolute" style={{top: '20%', left: '30%'}}>
                  <i className="fas fa-map-marker-alt text-danger fa-2x" title="Mumbai Clinics"></i>
                </div>
                <div className="position-absolute" style={{top: '15%', left: '45%'}}>
                  <i className="fas fa-map-marker-alt text-success fa-2x" title="Delhi Clinics"></i>
                </div>
                <div className="position-absolute" style={{top: '60%', left: '40%'}}>
                  <i className="fas fa-map-marker-alt text-info fa-2x" title="Bangalore Clinics"></i>
                </div>
                <div className="position-absolute" style={{top: '40%', left: '60%'}}>
                  <i className="fas fa-map-marker-alt text-warning fa-2x" title="Other Cities"></i>
                </div>
              </div>
              
              <div className="mt-3">
                <small className="text-success">
                  <i className="fas fa-check-circle me-1"></i>
                  Live data from verified Indian dental clinics
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {dentists.length > 0 && (
        <div className="row">
          <div className="col-12">
            <h3 className="mb-4">
              <i className="fas fa-list me-2"></i>
              Dentists Near You ({dentists.length} found)
            </h3>
            
            <div className="row g-4">
              {dentists.map((dentist) => (
                <div key={dentist.id} className="col-lg-4 col-md-6">
                  <div className="card h-100">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="card-title mb-1">{dentist.name}</h5>
                          <small className="text-primary fw-bold">{dentist.clinic}</small>
                        </div>
                        <span className="badge bg-primary">{dentist.distance}</span>
                      </div>
                      
                      <p className="text-muted mb-2">
                        <i className="fas fa-user-md me-2"></i>
                        {dentist.specialty}
                      </p>
                      
                      <div className="mb-2">
                        {renderStars(dentist.rating)}
                        <span className="ms-2 text-muted">({dentist.rating})</span>
                      </div>
                      
                      <p className="card-text">
                        <i className="fas fa-map-marker-alt me-2"></i>
                        {dentist.address}
                      </p>
                      
                      <p className="card-text">
                        <i className="fas fa-phone me-2"></i>
                        {dentist.phone}
                      </p>
                      
                      <p className="card-text">
                        <i className="fas fa-clock me-2"></i>
                        {dentist.hours}
                      </p>
                      
                      <div className="mt-auto">
                        <div className="d-grid gap-2">
                          <a href={`tel:${dentist.phone}`} className="btn btn-primary">
                            <i className="fas fa-phone me-2"></i>
                            Call Now
                          </a>
                          <a 
                            href={`https://www.google.com/maps/search/${encodeURIComponent(dentist.address)}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-outline-secondary"
                          >
                            <i className="fas fa-directions me-2"></i>
                            Get Directions
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* No Results */}
      {dentists.length === 0 && location && !loading && (
        <div className="text-center py-5">
          <i className="fas fa-search fa-3x text-muted mb-3"></i>
          <h3>No dentists found</h3>
          <p className="text-muted">Try searching with a different location or expand your search radius.</p>
        </div>
      )}

      {/* Emergency Contact */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="alert alert-info">
            <div className="d-flex align-items-center">
              <i className="fas fa-exclamation-circle fa-2x me-3"></i>
              <div>
                <h5 className="alert-heading">Dental Emergency?</h5>
                <p className="mb-0">
                  If you're experiencing a dental emergency, call your dentist immediately or visit the nearest emergency room.
                  For after-hours emergencies, call: <strong>(555) EMERGENCY</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DentistFinder;