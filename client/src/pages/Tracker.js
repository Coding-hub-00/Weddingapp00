import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Tracker = ({ user }) => {
  const [activities, setActivities] = useState([]);
  const [todayActivities, setTodayActivities] = useState({
    brushing: false,
    flossing: false,
    mouthwash: false
  });

  useEffect(() => {
    if (user) {
      fetchActivities();
    }
  }, [user]);

  const fetchActivities = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/activities', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setActivities(response.data);
      
      // Set today's activities
      const today = new Date().toISOString().split('T')[0];
      const todayData = response.data.filter(activity => activity.date === today);
      const todayStatus = {
        brushing: todayData.some(a => a.activity_type === 'brushing' && a.completed),
        flossing: todayData.some(a => a.activity_type === 'flossing' && a.completed),
        mouthwash: todayData.some(a => a.activity_type === 'mouthwash' && a.completed)
      };
      setTodayActivities(todayStatus);
    } catch (error) {
      console.error('Error fetching activities:', error);
    }
  };

  const logActivity = async (activityType, completed) => {
    if (!user) {
      alert('Please login to track activities');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const today = new Date().toISOString().split('T')[0];
      
      await axios.post('/api/activities', {
        activity_type: activityType,
        date: today,
        completed: completed,
        notes: ''
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setTodayActivities(prev => ({
        ...prev,
        [activityType]: completed
      }));
      
      fetchActivities();
    } catch (error) {
      console.error('Error logging activity:', error);
    }
  };

  const getWeeklyData = () => {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      last7Days.push(date.toISOString().split('T')[0]);
    }

    const brushingData = last7Days.map(date => 
      activities.filter(a => a.date === date && a.activity_type === 'brushing' && a.completed).length
    );
    
    const flossingData = last7Days.map(date => 
      activities.filter(a => a.date === date && a.activity_type === 'flossing' && a.completed).length
    );

    return {
      labels: last7Days.map(date => new Date(date).toLocaleDateString('en-US', { weekday: 'short' })),
      datasets: [
        {
          label: 'Brushing',
          data: brushingData,
          backgroundColor: 'rgba(33, 150, 243, 0.8)',
        },
        {
          label: 'Flossing',
          data: flossingData,
          backgroundColor: 'rgba(76, 175, 80, 0.8)',
        }
      ]
    };
  };

  if (!user) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2>Please login to access the activity tracker</h2>
          <a href="/login" className="btn btn-primary">Login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <h1 className="text-center mb-5">
            <i className="fas fa-chart-line me-2"></i>
            Dental Activity Tracker
          </h1>
        </div>
      </div>

      {/* Today's Activities */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="activity-tracker">
            <h3 className="mb-4">Today's Activities</h3>
            <div className="row g-3">
              <div className="col-md-4">
                <div className={`card text-center p-3 ${todayActivities.brushing ? 'bg-success text-white' : 'bg-light'}`}>
                  <i className="fas fa-tooth fa-2x mb-2"></i>
                  <h5>Brushing</h5>
                  <button 
                    className={`btn ${todayActivities.brushing ? 'btn-light' : 'btn-success'}`}
                    onClick={() => logActivity('brushing', !todayActivities.brushing)}
                  >
                    {todayActivities.brushing ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className={`card text-center p-3 ${todayActivities.flossing ? 'bg-success text-white' : 'bg-light'}`}>
                  <i className="fas fa-teeth fa-2x mb-2"></i>
                  <h5>Flossing</h5>
                  <button 
                    className={`btn ${todayActivities.flossing ? 'btn-light' : 'btn-success'}`}
                    onClick={() => logActivity('flossing', !todayActivities.flossing)}
                  >
                    {todayActivities.flossing ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className={`card text-center p-3 ${todayActivities.mouthwash ? 'bg-success text-white' : 'bg-light'}`}>
                  <i className="fas fa-tint fa-2x mb-2"></i>
                  <h5>Mouthwash</h5>
                  <button 
                    className={`btn ${todayActivities.mouthwash ? 'btn-light' : 'btn-success'}`}
                    onClick={() => logActivity('mouthwash', !todayActivities.mouthwash)}
                  >
                    {todayActivities.mouthwash ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="row">
        <div className="col-12">
          <div className="card p-4">
            <h3 className="mb-4">Weekly Progress</h3>
            <Bar 
              data={getWeeklyData()} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                  title: {
                    display: true,
                    text: 'Last 7 Days Activity'
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    max: 1
                  }
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracker;