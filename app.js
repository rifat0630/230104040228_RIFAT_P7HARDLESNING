// ======================================================
//  📌 App.js — Hardening & Security Version (P7)
//  By: Rifat Alhadi - 230104040228
// ======================================================

// Load environment variables
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');

// Pastikan file ini ada, jika error ganti path-nya sesuai struktur folder Anda
const ordersRoutes = require('./routes/ordersRoutes'); 

const app = express();

// =============================
// 🔐 Security Middlewares
// =============================

// 1. Helmet → mengamankan HTTP headers
app.use(helmet());

// 2. CORS → membatasi domain yang boleh akses
const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
app.use(
  cors({
    origin: allowedOrigin,
  })
);

// 3. Rate Limiting → mencegah spam
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 15) * 60 * 1000, // default 15 menit
  max: process.env.RATE_LIMIT_MAX || 100, // default 100 request (sesuai modul)
  message: {
    status: 'fail',
    message: 'Too many requests, please try again later.',
  },
});
app.use(limiter);

// =============================
// 🧩 Middleware parsing request
// =============================
app.use(express.json());

// =============================
// 📝 Logging dengan Morgan
// =============================
app.use(morgan('combined'));

// =============================
// 📌 Routes
// =============================

// Route Utama
app.use('/api/orders', ordersRoutes);

// Info Route
app.get('/api/info', (req, res) => {
  res.json({
    name: "Muhammad Rif'at Alhadi",
    nim: '230104040228',
    jurusan: 'Teknologi Informasi',
    project: 'P7-Hardening-OrdersAPI',
  });
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// ============================================================
// 🧪 RUTE SIMULASI ERROR (HANYA UNTUK PRAKTIKUM/SCREENSHOT)
// ============================================================
// Akses endpoint ini di Postman untuk screenshot "ERROR / 500"
app.get('/api/error-test', (req, res, next) => {
    // Kita buat error buatan
    const error = new Error("lastt");
    error.status = 500;
    // Lempar ke Global Error Handler
    next(error); 
});

// =============================
// 🚫 404 Handler (Endpoint Tidak Dikenal)
// =============================
// Menangani request ke URL yang tidak terdaftar (Screenshot "ANY")
app.use((req, res, next) => {
    res.status(404).json({
        status: 'fail',
        message: `Can't find ${req.originalUrl} on this server!`
    });
});

// =============================
// ⚠️ Global Error Handler (WAJIB)
// =============================
app.use((err, req, res, next) => {
  console.error('Global Error:', err.stack);

  // Menggunakan status error dari error itu sendiri, atau default 500
  const statusCode = err.status || 500;
  
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
});

// =============================
// 🚀 Jalankan Server
// =============================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});