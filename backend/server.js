import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/database.js';

dotenv.config();


const app =express();
const PORT = process.env.PORT;

connectDb();

app.get('/', (req, res) => {
    res.send('Hello World!')
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})

