const express = require('express');
const dotenv = require('dotenv');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);

const sequelize = require('./config/db');

dotenv.config();

const app = express();

/* =========================
   DATABASE CONNECTION
========================= */
sequelize.authenticate()
  .then(() => console.log('✅ Database Connected'))
  .catch(err => console.log('❌ DB Error:', err));

/* =========================
   BODY PARSERS
========================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   STATIC FILES
========================= */
app.use(express.static('public'));

/* =========================
   SESSION STORE
========================= */
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false
  }
});

/* =========================
   SESSION CONFIG
========================= */
app.use(
  session({
    key: 'user_session',
    secret: process.env.SESSION_SECRET || 'supersecretkey',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);

/* =========================
   VIEW ENGINE
========================= */
app.set('view engine', 'ejs');
app.set('views', './views');

/* =========================
   AUTH ROUTES
========================= */
app.use('/api/auth', require('./routes/authRoutes'));

/* =========================
   DASHBOARD ROUTES
========================= */
app.use('/', require('./routes/dashboardRoutes'));

/* =========================
   ADMIN ROUTES
========================= */
app.use('/', require('./routes/vendorAdminRoutes'));
app.use('/', require('./routes/customerAdminRoutes'));
app.use('/', require('./routes/orderAdminRoutes'));
app.use('/', require('./routes/productRoutes'));
app.use('/', require('./routes/adminSettingRoutes')); 

/* =========================
   PAGES
========================= */
app.get('/', (req, res) => {
  res.redirect('/login');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/register', (req, res) => {
  res.render('register');
});

/* =========================
   SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on ${PORT}`);
});