const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');
const logger = require('./middleware/logger');
const members = require('./Members');

const app = express();

// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, 'public', 'index.html'));
// });

//Use middleware
//app.use(logger);

//Handlebars middleware
app.engine('handlebars', exphbs.engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');

//Body Parser Middleware (allows us to read/interpret the json we send)
app.use(express.json());
//Handle urlencoded data
app.use(express.urlencoded({ extended: false }));

//Homepage Route
app.get('/', (req, res) =>
  res.render('index', {
    title: 'Member App',
    members,
  })
);

//One way to serve web content is via a static folder. Create any html pages
//you want and add them to a static folder

// set static folder
app.use(express.static(path.join(__dirname, 'public')));
//This allows us to create any numbver of html pages within 'Public' and route to them with ease

//'Members' API routes
app.use('/api/members', require('./routes/api/members'));
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
