const dotenv = require('dotenv');
dotenv.config();  // MUST BE FIRST

const express = require('express');
const app = express();
const cors = require('cors');

const visitorsRouter = require('./routes/visitors');
const emergencyRouter = require('./routes/emergency');


dotenv.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// serve uploads statically
app.use('/uploads', express.static(process.env.UPLOAD_DIR || 'uploads'));


app.use('/api/visitors', visitorsRouter);
app.use('/api/emergency', emergencyRouter);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server running on port', PORT));