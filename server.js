require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const documentRoutes = require('./routes/documentRoutes');

const app = express();
const hostname = process.env.HOST_NAME || '127.0.0.1';
const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost/wastebin';

app.set('view engine', 'ejs');
app.set('hostname', hostname);
app.set('port', port);
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();

app.use('/', documentRoutes);

app.listen(port, hostname, () => console.log(`Server running at: http://${hostname}:${port}`));
