require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server op http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('DB-verbinding mislukt', err);
    process.exit(1);
  });