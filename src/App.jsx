/* eslint-disable no-unused-vars */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { cities } from './data';
import './App.css';
// Import the functions you need from the SDKs you need
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA0ofVLKtqZLvmHYnAbZAKjCm_M5NGa9F8",
  authDomain: "sindsy-2024.firebaseapp.com",
  projectId: "sindsy-2024",
  storageBucket: "sindsy-2024.firebasestorage.app",
  messagingSenderId: "445535658904",
  appId: "1:445535658904:web:787534be4cb4570c56c1ed",
  measurementId: "G-ZFM8GHZPL1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Logo component
const Logo = () => (
  <div className="logo-container">
    {/* Replace the src with your local logo path like /logo.png */}
    <img
      src="https://i.ibb.co/1JtBFm4p/sindibadsyrialogo2.png"
      alt="سندباد سوريا"
      className="logo"
      onError={(e) => {
        e.target.src = 'https://via.placeholder.com/200x120?text=Sindbad+Turkey';
      }}
    />
  </div>
);

const Footer = () => (
  <footer style={{ textAlign: 'center', padding: '2rem', opacity: 0.7, fontSize: '0.9rem' }}>
    <p>© {new Date().getFullYear()} سندباد سوريا - جميع الحقوق محفوظة</p>
  </footer>
);

const Home = () => {
  return (
    <div className="container">
      <Logo />
      <h1>اختر المدينة</h1>
      <div className="grid">
        {cities.map((city) => (
          <Link to={`/city/${city.id}`} key={city.id} className="card">
            <img src={city.image} alt={city.name} />
            <div className="card-overlay">
              <span className="card-title">{city.name}</span>
            </div>
          </Link>
        ))}
      </div>
      <Footer />
    </div>
  );
};

const CityDetails = () => {
  const { cityId } = useParams();
  const city = cities.find((c) => c.id === cityId);

  if (!city) {
    return <div className="container"><h1>المدينة غير موجودة</h1></div>;
  }

  return (
    <div className="container">
      <div className="back-header">
        <Link to="/" className="back-button">
          <span className="back-icon">→</span>
          <span>العودة للرئيسية</span>
        </Link>
      </div>
      <Logo />
      <h1>{city.name}</h1>
      <div className="grid">
        {city.services.map((service) => (
          <a
            href={service.url}
            key={service.id}
            className="card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={service.image} alt={service.name} />
            <div className="card-overlay">
              <span className="card-title">{service.name}</span>
            </div>
          </a>
        ))}
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:cityId" element={<CityDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
