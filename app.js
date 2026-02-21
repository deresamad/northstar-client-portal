const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'layouts/main');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const clientRoutes = require('./routes/clientRoutes');

app.use('/', clientRoutes);

app.listen(PORT, () => {
    console.log(`NorthStar Advisory Portal running on http://localhost:${PORT}`);
});

module.exports = app;
