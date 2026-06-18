import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import cors from 'cors';
dotenv.config();
const app=express();
import userRoutes from './routes/user.routes.js';
import aiRoutes from './routes/ai.routes.js';
import sessionRoutes from './routes/session.routes.js';
import questionRoutes from './routes/question.routes.js';
import cookieParser from 'cookie-parser';
import bookkmarkRoutes from './routes/bookmark.routes.js';
const PORT=process.env.PORT || 3000;
console.log(process.env.MONGO_URI);
connectDB()
console.log("GROQ KEY =", process.env.GROQ_API_KEY);
console.log("FRONTEND_URL: ",process.env.FRONTEND_URL)
app.use(express.json());
app.use(cookieParser()); // Middleware to parse cookies
app.use(cors({
    origin: '*', // Allow all origins
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow specific HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization'] // Allow specific headers
}));


//Routes
app.use('/api/users', userRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/session', sessionRoutes);
app.use('/api/questions',questionRoutes);   
app.use('/api/bookmark',bookkmarkRoutes); 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});