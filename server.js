const express = require('express');
const app = express();
const path = require('path');

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to verify working hours
const checkWorkingHours = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // 0 is Sunday, 6 is Saturday
  const hour = date.getHours();

  // Working hours: Monday (1) to Friday (5), 9am to 5pm (17:00)
  // Logic: Day must be between 1 and 5. Hour must be >= 9 and < 17.
  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    // Render a "closed" page or send simple HTML
    res.render('closed', { 
        title: 'We are currently closed',
        message: 'The web application is only available during working hours (Monday to Friday, from 9 to 17).'
    });
  }
};

// Apply middleware globally or to specific routes
app.use(checkWorkingHours);

// Routes
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
