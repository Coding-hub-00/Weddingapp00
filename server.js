const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static files from React build
app.use(express.static(path.join(__dirname, 'client/build')));

// Database setup
const db = new sqlite3.Database('./dental_care.db');

// Initialize database tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    activity_type TEXT,
    date DATE,
    completed BOOLEAN DEFAULT 0,
    notes TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS tips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert sample tips
  db.run(`INSERT OR IGNORE INTO tips (id, title, content, category) VALUES 
    (1, 'Brush Twice Daily', 'Brush your teeth at least twice a day with fluoride toothpaste for 2 minutes each time.', 'hygiene'),
    (2, 'Floss Daily', 'Flossing removes plaque and food particles between teeth that brushing cannot reach.', 'hygiene'),
    (3, 'Limit Sugary Foods', 'Reduce consumption of sugary snacks and drinks to prevent tooth decay.', 'nutrition'),
    (4, 'Regular Checkups', 'Visit your dentist every 6 months for professional cleaning and checkups.', 'prevention')`);
});

// Middleware for JWT verification
const verifyToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied' });
  
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || 'dental_secret');
    req.user = verified;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// Routes
// Auth routes
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  
  db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', 
    [username, email, hashedPassword], function(err) {
    if (err) return res.status(400).json({ error: 'User already exists' });
    
    const token = jwt.sign({ id: this.lastID }, process.env.JWT_SECRET || 'dental_secret');
    res.json({ token, user: { id: this.lastID, username, email } });
  });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err || !user) return res.status(400).json({ error: 'Invalid credentials' });
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'dental_secret');
    res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
  });
});

// Tips routes
app.get('/api/tips', (req, res) => {
  db.all('SELECT * FROM tips ORDER BY RANDOM() LIMIT 1', (err, tips) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(tips);
  });
});

// Activity tracking routes
app.post('/api/activities', verifyToken, (req, res) => {
  const { activity_type, date, completed, notes } = req.body;
  
  db.run('INSERT OR REPLACE INTO activities (user_id, activity_type, date, completed, notes) VALUES (?, ?, ?, ?, ?)',
    [req.user.id, activity_type, date, completed, notes], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, message: 'Activity logged' });
  });
});

app.get('/api/activities', verifyToken, (req, res) => {
  db.all('SELECT * FROM activities WHERE user_id = ? ORDER BY date DESC', [req.user.id], (err, activities) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(activities);
  });
});

// News API integration
app.get('/api/news', async (req, res) => {
  try {
    const response = await axios.get(`https://newsapi.org/v2/everything?q=dental+health+oral+care&apiKey=${process.env.NEWS_API_KEY}&pageSize=10`);
    res.json(response.data.articles);
  } catch (error) {
    // Fallback news data
    res.json([
      {
        title: "The Importance of Regular Dental Checkups",
        description: "Learn why visiting your dentist every 6 months is crucial for maintaining oral health.",
        url: "#",
        urlToImage: "https://via.placeholder.com/300x200",
        publishedAt: new Date().toISOString()
      },
      {
        title: "How Diet Affects Your Oral Health",
        description: "Discover which foods promote healthy teeth and gums, and which ones to avoid.",
        url: "#",
        urlToImage: "https://via.placeholder.com/300x200",
        publishedAt: new Date().toISOString()
      }
    ]);
  }
});

// Symptom checker
app.post('/api/symptom-check', (req, res) => {
  const { symptoms } = req.body;
  
  const advice = {
    'tooth-pain': 'Tooth pain may indicate decay or infection. Rinse with warm salt water and see a dentist within 24-48 hours. In India, visit your nearest government dental college for affordable treatment.',
    'bleeding-gums': 'Bleeding gums often indicate gingivitis or vitamin C deficiency. Improve oral hygiene, eat more citrus fruits, and consult a dentist. Many Indian dental clinics offer free gum health checkups.',
    'bad-breath': 'Bad breath can be caused by poor oral hygiene, dry mouth, spicy foods, or underlying conditions. Stay hydrated, avoid tobacco/paan, and maintain good oral hygiene.',
    'sensitivity': 'Tooth sensitivity may be due to worn enamel or exposed roots. Use desensitizing toothpaste available at Indian pharmacies like Apollo or Medplus. Avoid very hot/cold foods.',
    'swollen-gums': 'Swollen gums may indicate infection or gum disease. Rinse with warm turmeric water (natural antiseptic) and see a dentist promptly. Government hospitals provide affordable treatment.',
    'jaw-pain': 'Jaw pain could be due to teeth grinding, TMJ disorder, or dental issues. Apply warm compress and avoid hard foods. Consult an oral surgeon if pain persists.',
    'loose-tooth': 'A loose tooth in adults is serious and may indicate gum disease or trauma. See a dentist immediately. Do not try to remove it yourself.',
    'mouth-sores': 'Mouth sores can be due to stress, spicy food, or viral infections. Rinse with salt water, avoid spicy foods, and see a dentist if sores persist beyond a week.'
  };
  
  const recommendations = symptoms.map(symptom => ({
    symptom,
    advice: advice[symptom] || 'Consult with a dental professional for proper diagnosis.'
  }));
  
  res.json({ recommendations });
});

// Admin dashboard
app.get('/admin', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>SmileCare Admin Dashboard</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
            .container { max-width: 1200px; margin: 0 auto; }
            .header { background: linear-gradient(135deg, #00BCD4, #4CAF50); color: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
            .section { background: white; padding: 20px; margin: 20px 0; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
            th { background: #f8f9fa; }
            .btn { background: #00BCD4; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; margin: 5px; }
            .btn:hover { background: #0097A7; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🦷 SmileCare Admin Dashboard</h1>
                <p>Backend Data Management</p>
            </div>
            
            <div class="section">
                <h2>📊 Database Tables</h2>
                <button class="btn" onclick="loadData('users')">View Users</button>
                <button class="btn" onclick="loadData('activities')">View Activities</button>
                <button class="btn" onclick="loadData('tips')">View Tips</button>
                <button class="btn" onclick="location.reload()">Refresh</button>
            </div>
            
            <div class="section" id="dataSection">
                <h3>Select a table to view data</h3>
            </div>
        </div>
        
        <script>
            async function loadData(table) {
                try {
                    const response = await fetch('/admin/data/' + table);
                    const data = await response.json();
                    displayData(table, data);
                } catch (error) {
                    document.getElementById('dataSection').innerHTML = '<h3>Error loading data: ' + error.message + '</h3>';
                }
            }
            
            function displayData(table, data) {
                const section = document.getElementById('dataSection');
                if (data.length === 0) {
                    section.innerHTML = '<h3>' + table.toUpperCase() + ' Table (Empty)</h3><p>No data found</p>';
                    return;
                }
                
                let html = '<h3>' + table.toUpperCase() + ' Table (' + data.length + ' records)</h3>';
                html += '<table><thead><tr>';
                
                // Table headers
                Object.keys(data[0]).forEach(key => {
                    html += '<th>' + key + '</th>';
                });
                html += '</tr></thead><tbody>';
                
                // Table rows
                data.forEach(row => {
                    html += '<tr>';
                    Object.values(row).forEach(value => {
                        html += '<td>' + (value || 'NULL') + '</td>';
                    });
                    html += '</tr>';
                });
                
                html += '</tbody></table>';
                section.innerHTML = html;
            }
        </script>
    </body>
    </html>
  `;
  res.send(html);
});

// API endpoints for admin data
app.get('/admin/data/users', (req, res) => {
  db.all('SELECT id, username, email, created_at FROM users', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/admin/data/activities', (req, res) => {
  db.all(`SELECT a.*, u.username 
          FROM activities a 
          LEFT JOIN users u ON a.user_id = u.id 
          ORDER BY a.date DESC`, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get('/admin/data/tips', (req, res) => {
  db.all('SELECT * FROM tips', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🦷 SmileCare server running on port ${PORT}`);
  console.log(`🌐 Local: http://localhost:${PORT}`);
  console.log(`🔧 Admin: http://localhost:${PORT}/admin`);
  console.log(`📱 Ready for external access!`);
});