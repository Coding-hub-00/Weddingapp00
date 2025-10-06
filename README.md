# Dental Care Website

A comprehensive full-stack web application designed to educate users about oral hygiene and dental health.

## 🦷 Features

### Core Functionality
- **Daily Dental Tips** - Dynamic dental care quotes/tips fetched daily
- **Activity Tracker** - Log brushing/flossing routines with progress visualization
- **Symptom Checker** - Interactive form for dental symptom analysis
- **Dental News & Research** - Latest dental health articles and research
- **Nutrition Guidance** - Food habits for optimal oral health
- **Dentist Finder** - Locate nearby dental professionals
- **Kids Brushing Guide** - Fun, interactive brushing timer and guide

### Technical Features
- **User Authentication** - JWT-based login/register system
- **Progress Tracking** - Visual charts and statistics
- **Responsive Design** - Mobile-first approach
- **Real-time Updates** - Dynamic content updates
- **SQLite Database** - Lightweight data storage

## 🛠️ Technology Stack

### Frontend
- **React.js** - Modern UI framework
- **Bootstrap 5** - Responsive CSS framework
- **Chart.js** - Data visualization
- **Axios** - HTTP client
- **React Router** - Client-side routing

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **SQLite3** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### APIs
- **News API** - Dental health articles
- **Google Maps API** - Dentist location services

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your API keys:
   ```
   JWT_SECRET=your_jwt_secret_here
   NEWS_API_KEY=your_news_api_key_here
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   PORT=5000
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React app:
   ```bash
   npm start
   ```

## 📱 Usage

### For Users
1. **Register/Login** - Create an account to track progress
2. **Daily Tips** - View personalized dental care tips
3. **Track Activities** - Log daily brushing and flossing
4. **Check Symptoms** - Get advice for dental concerns
5. **Read News** - Stay updated with latest research
6. **Find Dentists** - Locate nearby dental professionals
7. **Kids Guide** - Interactive brushing timer for children

### API Endpoints

#### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

#### Content
- `GET /api/tips` - Get daily dental tips
- `GET /api/news` - Fetch dental health news

#### Activities (Protected)
- `POST /api/activities` - Log dental activity
- `GET /api/activities` - Get user activities

#### Health
- `POST /api/symptom-check` - Analyze symptoms

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  password TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Activities Table
```sql
CREATE TABLE activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  activity_type TEXT,
  date DATE,
  completed BOOLEAN DEFAULT 0,
  notes TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id)
);
```

### Tips Table
```sql
CREATE TABLE tips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  content TEXT,
  category TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 UI Components

### Pages
- **Home** - Hero section with daily tips and feature overview
- **Tracker** - Activity logging with progress charts
- **Symptom Checker** - Interactive symptom analysis
- **News** - Latest dental health articles
- **Nutrition** - Oral health nutrition guide
- **Dentist Finder** - Location-based dentist search
- **Kids Guide** - Interactive brushing timer
- **Login/Register** - User authentication

### Components
- **Navbar** - Navigation with user authentication
- **Charts** - Progress visualization
- **Cards** - Content display components

## 🔧 Configuration

### Environment Variables
```
JWT_SECRET=your_jwt_secret_key
NEWS_API_KEY=your_news_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
PORT=5000
```

### API Keys Required
1. **News API** - Get free key from [newsapi.org](https://newsapi.org)
2. **Google Maps API** - Get key from [Google Cloud Console](https://console.cloud.google.com)

## 📊 Features in Detail

### Activity Tracker
- Daily habit logging (brushing, flossing, mouthwash)
- Weekly progress visualization
- Streak tracking
- Achievement system

### Symptom Checker
- Interactive symptom selection
- AI-powered advice generation
- Severity assessment
- Professional consultation recommendations

### Kids Guide
- 2-minute brushing timer
- Step-by-step instructions
- Fun animations and colors
- Reward system

### Dentist Finder
- Location-based search
- Google Maps integration
- Dentist ratings and reviews
- Contact information

## 🚀 Deployment

### Production Build
```bash
# Build React app
cd client && npm run build

# Start production server
npm start
```

### Deployment Options
- **Heroku** - Easy deployment with Git
- **Vercel** - Frontend deployment
- **DigitalOcean** - Full-stack deployment
- **AWS** - Scalable cloud deployment

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Email: support@dentalcare.com
- Documentation: Check this README file

## 🙏 Acknowledgments

- Bootstrap team for the CSS framework
- Chart.js for data visualization
- News API for health articles
- Google Maps for location services

---

**Dental Care Website** - Your Complete Oral Health Companion 🦷"# Weddingapp00" 
