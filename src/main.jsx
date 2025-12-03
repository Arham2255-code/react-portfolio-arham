import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Ya './App.jsx' agar aapne file ka naam badla hai

// 1. Zaroori CSS Imports
// Bootstrap ki default styling ko import karein
import 'bootstrap/dist/css/bootstrap.min.css'; 
// Aapki custom CSS (jismein sidebar margin aur scroll behaviour hai)
import './index.css'; 


// React application ko "root" element mein render karna
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
