import React, { useState } from 'react';
import axios from 'axios';

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const symptoms = [
    { id: 'tooth-pain', label: 'Tooth Pain', icon: 'fas fa-exclamation-triangle' },
    { id: 'bleeding-gums', label: 'Bleeding Gums', icon: 'fas fa-tint' },
    { id: 'bad-breath', label: 'Bad Breath', icon: 'fas fa-wind' },
    { id: 'sensitivity', label: 'Tooth Sensitivity', icon: 'fas fa-thermometer-half' },
    { id: 'swollen-gums', label: 'Swollen Gums', icon: 'fas fa-plus-circle' },
    { id: 'jaw-pain', label: 'Jaw Pain', icon: 'fas fa-head-side-virus' },
    { id: 'loose-tooth', label: 'Loose Tooth', icon: 'fas fa-tooth' },
    { id: 'mouth-sores', label: 'Mouth Sores', icon: 'fas fa-circle' }
  ];

  const toggleSymptom = (symptomId) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const checkSymptoms = async () => {
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/symptom-check', {
        symptoms: selectedSymptoms
      });
      setResults(response.data);
    } catch (error) {
      console.error('Error checking symptoms:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (symptom) => {
    const highSeverity = ['tooth-pain', 'swollen-gums', 'loose-tooth'];
    const mediumSeverity = ['bleeding-gums', 'jaw-pain', 'mouth-sores'];
    
    if (highSeverity.includes(symptom)) return 'danger';
    if (mediumSeverity.includes(symptom)) return 'warning';
    return 'info';
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="symptom-checker">
            <div className="text-center mb-5">
              <h1>
                <i className="fas fa-stethoscope me-2"></i>
                Dental Symptom Checker
              </h1>
              <p className="lead">
                Select your symptoms to get preliminary advice. This is not a substitute for professional medical diagnosis.
              </p>
            </div>

            {/* Symptom Selection */}
            <div className="mb-4">
              <h3 className="mb-3">Select Your Symptoms:</h3>
              <div className="row g-3">
                {symptoms.map(symptom => (
                  <div key={symptom.id} className="col-md-6">
                    <div 
                      className={`card symptom-card h-100 cursor-pointer ${
                        selectedSymptoms.includes(symptom.id) ? 'border-primary bg-primary text-white' : ''
                      }`}
                      onClick={() => toggleSymptom(symptom.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center">
                        <i className={`${symptom.icon} fa-2x mb-2`}></i>
                        <h6>{symptom.label}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Check Button */}
            <div className="text-center mb-4">
              <button 
                className="btn btn-primary btn-lg"
                onClick={checkSymptoms}
                disabled={loading || selectedSymptoms.length === 0}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-search me-2"></i>
                    Check Symptoms
                  </>
                )}
              </button>
            </div>

            {/* Results */}
            {results && (
              <div className="results-section">
                <h3 className="mb-4">
                  <i className="fas fa-clipboard-list me-2"></i>
                  Analysis Results
                </h3>
                
                {results.recommendations.map((rec, index) => (
                  <div key={index} className={`alert alert-${getSeverityColor(rec.symptom)} mb-3`}>
                    <div className="d-flex align-items-start">
                      <i className="fas fa-info-circle me-3 mt-1"></i>
                      <div>
                        <h6 className="alert-heading">
                          {symptoms.find(s => s.id === rec.symptom)?.label}
                        </h6>
                        <p className="mb-0">{rec.advice}</p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="alert alert-info mt-4">
                  <div className="d-flex align-items-start">
                    <i className="fas fa-info-circle me-3 mt-1"></i>
                    <div>
                      <h6 className="alert-heading">Indian Healthcare Resources</h6>
                      <ul className="mb-0">
                        <li><strong>Emergency:</strong> Call 102 for medical emergency</li>
                        <li><strong>Affordable Care:</strong> Government dental colleges offer low-cost treatment</li>
                        <li><strong>Insurance:</strong> Check if your treatment is covered under Ayushman Bharat</li>
                        <li><strong>Telemedicine:</strong> Use Practo or 1mg for online consultations</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="alert alert-warning mt-3">
                  <div className="d-flex align-items-start">
                    <i className="fas fa-exclamation-triangle me-3 mt-1"></i>
                    <div>
                      <h6 className="alert-heading">Medical Disclaimer</h6>
                      <p className="mb-0">
                        This symptom checker provides general information only and is not a substitute for professional medical advice. 
                        Please consult with a qualified dentist for proper diagnosis and treatment.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-4">
                  <a href="/dentist-finder" className="btn btn-success btn-lg">
                    <i className="fas fa-map-marker-alt me-2"></i>
                    Find a Dentist Near You
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;