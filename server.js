import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js';
import diakRoute from './routes/diak.js';
import versenyRoute from './routes/versenyek.js';


dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

// utvonalak
app.use('/api/diak', diakRoute);
app.use('/api/versenyek', versenyRoute);

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})