const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const app = express();

dotenv.config();
const port = process.env.PORT || 3000;
app.use(cors({
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const connectDB = require('./config/index');
connectDB()
.then(()=>{
    console.log("Database connected successfully");
}).catch((err)=>{
    console.log("Database connection failed:", err);
});

const userRoutes = require('./routes/user.routes');
app.use('/api/v1', userRoutes);
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
})

