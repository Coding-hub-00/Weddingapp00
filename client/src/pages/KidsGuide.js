import React, { useState, useEffect } from 'react';

const KidsGuide = () => {
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [currentStep, setCurrentStep] = useState(0);

  const brushingSteps = [
    {
      title: "Get Ready!",
      instruction: "Put toothpaste on your toothbrush",
      icon: "fas fa-toothbrush",
      color: "#FF6B6B"
    },
    {
      title: "Front Teeth",
      instruction: "Brush the front of your teeth in circles",
      icon: "fas fa-smile",
      color: "#4ECDC4"
    },
    {
      title: "Back Teeth",
      instruction: "Don't forget the back teeth!",
      icon: "fas fa-tooth",
      color: "#45B7D1"
    },
    {
      title: "Inside Surfaces",
      instruction: "Brush the inside of all your teeth",
      icon: "fas fa-circle",
      color: "#96CEB4"
    },
    {
      title: "Tongue Time",
      instruction: "Gently brush your tongue",
      icon: "fas fa-language",
      color: "#FFEAA7"
    },
    {
      title: "All Done!",
      instruction: "Great job! Rinse and smile!",
      icon: "fas fa-star",
      color: "#DDA0DD"
    }
  ];

  useEffect(() => {
    let interval = null;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prevTime => {
          const newTime = prevTime - 1;
          
          // Change step every 20 seconds (120, 100, 80, 60, 40, 20)
          const stepDuration = 20;
          const newStep = Math.floor((120 - newTime) / stepDuration);
          if (newStep < brushingSteps.length - 1 && newStep !== currentStep) {
            setCurrentStep(newStep);
            playStepSound();
          }
          
          return newTime;
        });
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      setCurrentStep(brushingSteps.length - 1);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerActive, timeLeft, currentStep, brushingSteps.length]);

  const startTimer = () => {
    setTimerActive(true);
    setTimeLeft(120);
    setCurrentStep(0);
    // Play start sound (browser beep)
    if (typeof Audio !== 'undefined') {
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
        audio.play().catch(() => {});
      } catch (e) {}
    }
  };

  const stopTimer = () => {
    setTimerActive(false);
    setTimeLeft(120);
    setCurrentStep(0);
  };

  const playStepSound = () => {
    // Play step change sound
    if (typeof Audio !== 'undefined') {
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
        audio.play().catch(() => {});
      } catch (e) {}
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return ((120 - timeLeft) / 120) * 100;
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="text-center mb-5">
            <h1 style={{ color: '#FF6B6B', fontSize: '3rem' }}>
              <i className="fas fa-child me-2"></i>
              Kids Brushing Guide
            </h1>
            <p className="lead" style={{ color: '#4ECDC4', fontSize: '1.5rem' }}>
              Make brushing fun with our interactive 2-minute timer!
            </p>
          </div>
        </div>
      </div>

      {/* Brushing Timer */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-6">
          <div className="brushing-timer" style={{ background: brushingSteps[currentStep]?.color || '#FF6B6B' }}>
            <div className="timer-circle" style={{ borderColor: timeLeft <= 30 ? '#ff4757' : timeLeft <= 60 ? '#ffa502' : 'rgba(255,255,255,0.3)' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold' }}>
                {formatTime(timeLeft)}
              </div>
              {timeLeft === 0 && (
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '4rem' }}>
                  🎉
                </div>
              )}
            </div>
            
            <div className="mb-4">
              <i className={`${brushingSteps[currentStep]?.icon} fa-4x mb-3`} style={{ animation: currentStep !== 0 ? 'bounce 0.5s' : 'none' }}></i>
              <h3>{brushingSteps[currentStep]?.title}</h3>
              <p style={{ fontSize: '1.2rem' }}>{brushingSteps[currentStep]?.instruction}</p>
              {timeLeft === 0 && (
                <div className="mt-3">
                  <h4 style={{ color: '#2ed573' }}>🎊 Excellent Job! 🎊</h4>
                  <p>You've completed your 2-minute brushing routine!</p>
                </div>
              )}
            </div>

            <div className="progress mb-4" style={{ height: '10px' }}>
              <div 
                className="progress-bar bg-white" 
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>

            <div className="d-flex gap-3 justify-content-center">
              {!timerActive ? (
                <button className="btn btn-light btn-lg" onClick={startTimer}>
                  <i className="fas fa-play me-2"></i>
                  Start Brushing!
                </button>
              ) : (
                <button className="btn btn-outline-light btn-lg" onClick={stopTimer}>
                  <i className="fas fa-stop me-2"></i>
                  Stop
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fun Facts */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="text-center mb-4" style={{ color: '#4ECDC4' }}>
            <i className="fas fa-lightbulb me-2"></i>
            Fun Dental Facts for Kids!
          </h2>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 text-center p-4" style={{ borderColor: '#FF6B6B', borderWidth: '3px' }}>
                <i className="fas fa-tooth fa-3x mb-3" style={{ color: '#FF6B6B' }}></i>
                <h5>Tooth Fairy Facts</h5>
                <p>Did you know the Tooth Fairy collects about 300,000 teeth per night?</p>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 text-center p-4" style={{ borderColor: '#4ECDC4', borderWidth: '3px' }}>
                <i className="fas fa-elephant fa-3x mb-3" style={{ color: '#4ECDC4' }}></i>
                <h5>Animal Teeth</h5>
                <p>Elephants can have teeth as big as bricks! But don't worry, yours are just the right size.</p>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 text-center p-4" style={{ borderColor: '#45B7D1', borderWidth: '3px' }}>
                <i className="fas fa-diamond fa-3x mb-3" style={{ color: '#45B7D1' }}></i>
                <h5>Strong as Diamonds</h5>
                <p>Tooth enamel is the hardest substance in your body - even harder than bone!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brushing Steps Guide */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="text-center mb-4" style={{ color: '#96CEB4' }}>
            <i className="fas fa-list-ol me-2"></i>
            How to Brush Your Teeth
          </h2>
          
          <div className="row g-3">
            {brushingSteps.slice(0, -1).map((step, index) => (
              <div key={index} className="col-lg-2 col-md-4 col-6">
                <div className="card h-100 text-center p-3" style={{ backgroundColor: step.color, color: 'white' }}>
                  <div className="card-body">
                    <div className="mb-2" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                      {index + 1}
                    </div>
                    <i className={`${step.icon} fa-2x mb-2`}></i>
                    <h6>{step.title}</h6>
                    <small>{step.instruction}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rewards Section */}
      <div className="row">
        <div className="col-12">
          <div className="card" style={{ backgroundColor: '#FFEAA7', border: 'none' }}>
            <div className="card-body text-center p-5">
              <h2 style={{ color: '#D63031' }}>
                <i className="fas fa-trophy me-2"></i>
                Brushing Rewards!
              </h2>
              <p className="lead" style={{ color: '#2D3436' }}>
                Brush your teeth twice a day to earn these awesome rewards:
              </p>
              
              <div className="row g-4 mt-3">
                <div className="col-md-3">
                  <div className="text-center">
                    <i className="fas fa-star fa-3x mb-2" style={{ color: '#FDCB6E' }}></i>
                    <h5>Healthy Smile</h5>
                    <p>Keep your teeth sparkling clean!</p>
                  </div>
                </div>
                
                <div className="col-md-3">
                  <div className="text-center">
                    <i className="fas fa-heart fa-3x mb-2" style={{ color: '#E84393' }}></i>
                    <h5>Strong Teeth</h5>
                    <p>Build super strong teeth that last forever!</p>
                  </div>
                </div>
                
                <div className="col-md-3">
                  <div className="text-center">
                    <i className="fas fa-thumbs-up fa-3x mb-2" style={{ color: '#00B894' }}></i>
                    <h5>Fresh Breath</h5>
                    <p>Have the freshest breath in class!</p>
                  </div>
                </div>
                
                <div className="col-md-3">
                  <div className="text-center">
                    <i className="fas fa-medal fa-3x mb-2" style={{ color: '#A29BFE' }}></i>
                    <h5>Dental Hero</h5>
                    <p>Become a dental superhero!</p>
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

export default KidsGuide;